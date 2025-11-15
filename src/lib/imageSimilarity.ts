import { Product } from './supabase';

interface ColorHistogram {
  r: number[];
  g: number[];
  b: number[];
}

interface ImageFeatures {
  colorHistogram: ColorHistogram;
  brightness: number;
  dominantColors: { r: number; g: number; b: number }[];
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => {
      img.crossOrigin = '';
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = url;
    };
    img.src = url;
  });
}

function extractImageFeatures(img: HTMLImageElement): ImageFeatures {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  if (!ctx) {
    throw new Error('Could not get canvas context');
  }

  const maxSize = 100;
  let width = img.width;
  let height = img.height;

  if (width > height) {
    if (width > maxSize) {
      height = (height * maxSize) / width;
      width = maxSize;
    }
  } else {
    if (height > maxSize) {
      width = (width * maxSize) / height;
      height = maxSize;
    }
  }

  canvas.width = width;
  canvas.height = height;
  ctx.drawImage(img, 0, 0, width, height);

  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;

  const rHist = new Array(16).fill(0);
  const gHist = new Array(16).fill(0);
  const bHist = new Array(16).fill(0);

  let totalBrightness = 0;
  const colorClusters: { [key: string]: number } = {};

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    rHist[Math.floor(r / 16)]++;
    gHist[Math.floor(g / 16)]++;
    bHist[Math.floor(b / 16)]++;

    totalBrightness += (r + g + b) / 3;

    const clusterKey = `${Math.floor(r / 32)}_${Math.floor(g / 32)}_${Math.floor(b / 32)}`;
    colorClusters[clusterKey] = (colorClusters[clusterKey] || 0) + 1;
  }

  const pixelCount = data.length / 4;
  const normalizedRHist = rHist.map(v => v / pixelCount);
  const normalizedGHist = gHist.map(v => v / pixelCount);
  const normalizedBHist = bHist.map(v => v / pixelCount);

  const dominantClusters = Object.entries(colorClusters)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([key]) => {
      const [r, g, b] = key.split('_').map(Number);
      return { r: r * 32 + 16, g: g * 32 + 16, b: b * 32 + 16 };
    });

  return {
    colorHistogram: {
      r: normalizedRHist,
      g: normalizedGHist,
      b: normalizedBHist
    },
    brightness: totalBrightness / pixelCount,
    dominantColors: dominantClusters
  };
}

function compareColorHistograms(hist1: number[], hist2: number[]): number {
  let sum = 0;
  for (let i = 0; i < hist1.length; i++) {
    sum += Math.min(hist1[i], hist2[i]);
  }
  return sum;
}

function compareDominantColors(
  colors1: { r: number; g: number; b: number }[],
  colors2: { r: number; g: number; b: number }[]
): number {
  let totalSimilarity = 0;

  for (const c1 of colors1) {
    let maxSimilarity = 0;
    for (const c2 of colors2) {
      const distance = Math.sqrt(
        Math.pow(c1.r - c2.r, 2) +
        Math.pow(c1.g - c2.g, 2) +
        Math.pow(c1.b - c2.b, 2)
      );
      const similarity = 1 - (distance / (255 * Math.sqrt(3)));
      maxSimilarity = Math.max(maxSimilarity, similarity);
    }
    totalSimilarity += maxSimilarity;
  }

  return totalSimilarity / colors1.length;
}

function calculateSimilarity(features1: ImageFeatures, features2: ImageFeatures): number {
  const histR = compareColorHistograms(features1.colorHistogram.r, features2.colorHistogram.r);
  const histG = compareColorHistograms(features1.colorHistogram.g, features2.colorHistogram.g);
  const histB = compareColorHistograms(features1.colorHistogram.b, features2.colorHistogram.b);

  const histogramSimilarity = (histR + histG + histB) / 3;

  const brightnessDiff = Math.abs(features1.brightness - features2.brightness);
  const brightnessSimilarity = 1 - (brightnessDiff / 255);

  const colorSimilarity = compareDominantColors(features1.dominantColors, features2.dominantColors);

  return (
    histogramSimilarity * 0.4 +
    brightnessSimilarity * 0.2 +
    colorSimilarity * 0.4
  );
}

export async function findSimilarProducts(
  uploadedImageUrl: string,
  products: Product[]
): Promise<Array<Product & { similarity: number }>> {
  try {
    const uploadedImg = await loadImage(uploadedImageUrl);
    const uploadedFeatures = extractImageFeatures(uploadedImg);

    const productsWithSimilarity = await Promise.all(
      products.map(async (product) => {
        try {
          const productImg = await loadImage(product.image_url);
          const productFeatures = extractImageFeatures(productImg);
          const similarity = calculateSimilarity(uploadedFeatures, productFeatures);

          return {
            ...product,
            similarity: Math.round(similarity * 100)
          };
        } catch (error) {
          console.error(`Error processing product ${product.id}:`, error);
          return {
            ...product,
            similarity: 0
          };
        }
      })
    );

    return productsWithSimilarity
      .filter(p => p.similarity > 0)
      .sort((a, b) => b.similarity - a.similarity);
  } catch (error) {
    console.error('Error finding similar products:', error);
    return [];
  }
}
