export function generateRandomPoints(n, width, height) {
  const padding = Math.min(width, height) * 0.1;
  const w = width - padding * 2;
  const h = height - padding * 2;

  // Generate naturally clustered data using Gaussian clusters
  const numNaturalClusters = Math.floor(Math.random() * 3) + 3;
  const centers = Array.from({ length: numNaturalClusters }, () => ({
    x: padding + Math.random() * w,
    y: padding + Math.random() * h,
  }));

  const spread = Math.min(w, h) * 0.12;

  return Array.from({ length: n }, (_, i) => {
    const c = centers[Math.floor(Math.random() * numNaturalClusters)];
    const angle = Math.random() * 2 * Math.PI;
    const r = Math.abs(gaussRandom()) * spread;
    return {
      id: i,
      x: Math.max(padding, Math.min(width - padding, c.x + Math.cos(angle) * r)),
      y: Math.max(padding, Math.min(height - padding, c.y + Math.sin(angle) * r)),
    };
  });
}

// Box-Muller transform for Gaussian distribution
function gaussRandom() {
  const u = 1 - Math.random();
  const v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

export function euclideanDistance(a, b) {
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
}

// K-Means++ initialization for better convergence
export function initializeCentroids(k, points) {
  const centroids = [];
  // Pick first centroid randomly
  centroids.push({ ...points[Math.floor(Math.random() * points.length)] });

  for (let i = 1; i < k; i++) {
    // Squared distances to nearest centroid
    const dists = points.map((p) => {
      const minD = Math.min(...centroids.map((c) => euclideanDistance(p, c)));
      return minD * minD;
    });

    // Weighted random selection
    const total = dists.reduce((s, d) => s + d, 0);
    let rand = Math.random() * total;
    let idx = 0;
    for (let j = 0; j < dists.length; j++) {
      rand -= dists[j];
      if (rand <= 0) {
        idx = j;
        break;
      }
    }
    centroids.push({ ...points[idx] });
  }

  return centroids;
}

export function assignPoints(points, centroids) {
  return points.map((point) => {
    let minDist = Infinity;
    let assignment = 0;
    centroids.forEach((c, i) => {
      const d = euclideanDistance(point, c);
      if (d < minDist) {
        minDist = d;
        assignment = i;
      }
    });
    return assignment;
  });
}

export function updateCentroids(points, assignments, k, oldCentroids) {
  return Array.from({ length: k }, (_, i) => {
    const clusterPts = points.filter((_, j) => assignments[j] === i);
    if (clusterPts.length === 0) return { ...oldCentroids[i] };
    return {
      x: clusterPts.reduce((s, p) => s + p.x, 0) / clusterPts.length,
      y: clusterPts.reduce((s, p) => s + p.y, 0) / clusterPts.length,
    };
  });
}

export function calculateSSE(points, assignments, centroids) {
  return points.reduce((sse, p, i) => {
    const c = centroids[assignments[i]];
    return sse + euclideanDistance(p, c) ** 2;
  }, 0);
}

export function hasConverged(oldCentroids, newCentroids, threshold = 0.3) {
  return oldCentroids.every((old, i) => euclideanDistance(old, newCentroids[i]) < threshold);
}
