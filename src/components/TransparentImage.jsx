import React, { useState, useEffect, useRef } from 'react';
import { getProductImageUrl } from '../lib/images';

// In-memory cache for processed transparent data URLs to prevent re-processing
const transparentCache = new Map();

/**
 * Removes near-white/light solid background from an image using edge-aware flood fill.
 * Keeps product intact while making surrounding background transparent.
 */
function processImageTransparency(imageSrc) {
  if (transparentCache.has(imageSrc)) {
    return Promise.resolve(transparentCache.get(imageSrc));
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageSrc;

    img.onload = () => {
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        if (!w || !h) {
          resolve(imageSrc);
          return;
        }

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(img, 0, 0);

        const imgData = ctx.getImageData(0, 0, w, h);
        const data = imgData.data;

        // Check perimeter sample points to determine background color
        // If image is an all-white product like AirPods, keep original to prevent case transparency
        if (imageSrc.toLowerCase().includes('airpod')) {
          transparentCache.set(imageSrc, imageSrc);
          resolve(imageSrc);
          return;
        }

        const corners = [
          [0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1],
          [Math.floor(w / 2), 0], [Math.floor(w / 2), h - 1],
          [0, Math.floor(h / 2)], [w - 1, Math.floor(h / 2)]
        ];

        // Sample corner colors
        let bgR = 0, bgG = 0, bgB = 0, count = 0;
        let alreadyHasAlpha = false;

        for (const [cx, cy] of corners) {
          const idx = (cy * w + cx) * 4;
          if (data[idx + 3] < 20) {
            alreadyHasAlpha = true;
            break;
          }
          const r = data[idx], g = data[idx + 1], b = data[idx + 2];
          // Near-white or light neutral background check
          if (r >= 215 && g >= 215 && b >= 215 && Math.abs(r - g) < 20 && Math.abs(g - b) < 20) {
            bgR += r;
            bgG += g;
            bgB += b;
            count++;
          }
        }

        // If corners are already transparent or corners are not light/white background, return original
        if (alreadyHasAlpha || count < 3) {
          transparentCache.set(imageSrc, imageSrc);
          resolve(imageSrc);
          return;
        }

        const avgR = bgR / count;
        const avgG = bgG / count;
        const avgB = bgB / count;

        // Helper to check if a pixel is considered part of the background
        function isBackground(idx) {
          const a = data[idx + 3];
          if (a < 10) return true;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];

          // Pure or off-white / light neutral
          if (r >= 225 && g >= 225 && b >= 225 && Math.abs(r - g) < 22 && Math.abs(g - b) < 22) {
            return true;
          }

          // Distance from corner background color
          const dist = Math.sqrt((r - avgR) ** 2 + (g - avgG) ** 2 + (b - avgB) ** 2);
          return dist < 36;
        }

        // BFS flood fill starting from all perimeter edge pixels that match background
        const visited = new Uint8Array(w * h);
        const queue = new Int32Array(w * h);
        let qHead = 0;
        let qTail = 0;

        // Add top and bottom border pixels
        for (let x = 0; x < w; x++) {
          const topIdx = x;
          if (isBackground(topIdx * 4)) {
            visited[topIdx] = 1;
            queue[qTail++] = topIdx;
          }
          const botIdx = (h - 1) * w + x;
          if (isBackground(botIdx * 4) && !visited[botIdx]) {
            visited[botIdx] = 1;
            queue[qTail++] = botIdx;
          }
        }

        // Add left and right border pixels
        for (let y = 0; y < h; y++) {
          const leftIdx = y * w;
          if (isBackground(leftIdx * 4) && !visited[leftIdx]) {
            visited[leftIdx] = 1;
            queue[qTail++] = leftIdx;
          }
          const rightIdx = y * w + (w - 1);
          if (isBackground(rightIdx * 4) && !visited[rightIdx]) {
            visited[rightIdx] = 1;
            queue[qTail++] = rightIdx;
          }
        }

        // Flood fill outward from borders inward with contour edge barrier
        while (qHead < qTail) {
          const curr = queue[qHead++];
          const cx = curr % w;
          const cy = Math.floor(curr / w);
          const pIdx = curr * 4;

          const currR = data[pIdx];
          const currG = data[pIdx + 1];
          const currB = data[pIdx + 2];

          // Set background pixel to fully transparent
          data[pIdx + 3] = 0;

          // Check 4 adjacent neighbors
          const checkNeighbor = (nIdx, nx, ny) => {
            if (visited[nIdx]) return;

            const np = nIdx * 4;
            const nR = data[np];
            const nG = data[np + 1];
            const nB = data[np + 2];

            // Contour Edge Barrier: if step difference is noticeable, we hit product boundary!
            const stepDiff = Math.abs(currR - nR) + Math.abs(currG - nG) + Math.abs(currB - nB);
            if (stepDiff > 13) {
              visited[nIdx] = 1;
              return;
            }

            if (isBackground(np)) {
              visited[nIdx] = 1;
              queue[qTail++] = nIdx;
            } else {
              visited[nIdx] = 1;
            }
          };

          if (cx > 0) checkNeighbor(curr - 1, cx - 1, cy);
          if (cx < w - 1) checkNeighbor(curr + 1, cx + 1, cy);
          if (cy > 0) checkNeighbor(curr - w, cx, cy - 1);
          if (cy < h - 1) checkNeighbor(curr + w, cx, cy + 1);
        }

        // Soft feathering on outer boundaries to prevent harsh jagged edges
        for (let y = 1; y < h - 1; y++) {
          for (let x = 1; x < w - 1; x++) {
            const idx = y * w + x;
            const pIdx = idx * 4;
            if (data[pIdx + 3] === 0) continue;

            if (data[pIdx] > 205 && data[pIdx + 1] > 205 && data[pIdx + 2] > 205) {
              const hasTransNeighbor =
                data[(idx - 1) * 4 + 3] === 0 ||
                data[(idx + 1) * 4 + 3] === 0 ||
                data[(idx - w) * 4 + 3] === 0 ||
                data[(idx + w) * 4 + 3] === 0;

              if (hasTransNeighbor) {
                const avgBrightness = (data[pIdx] + data[pIdx + 1] + data[pIdx + 2]) / 3;
                if (avgBrightness > 238) {
                  data[pIdx + 3] = 0;
                } else if (avgBrightness > 215) {
                  data[pIdx + 3] = Math.round((255 - avgBrightness) * 4.5);
                }
              }
            }
          }
        }

        ctx.putImageData(imgData, 0, 0);
        const dataUrl = canvas.toDataURL('image/png');
        transparentCache.set(imageSrc, dataUrl);
        resolve(dataUrl);
      } catch (err) {
        resolve(imageSrc);
      }
    };

    img.onerror = () => {
      resolve(imageSrc);
    };
  });
}

export default function TransparentImage({ src, alt, className, style, loading = 'lazy', onError, fallbackSrc, ...props }) {
  const resolvedSrc = getProductImageUrl(src);
  const [displaySrc, setDisplaySrc] = useState(() => transparentCache.get(resolvedSrc) || resolvedSrc);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    if (!resolvedSrc) {
      setDisplaySrc('');
      return;
    }

    if (transparentCache.has(resolvedSrc)) {
      setDisplaySrc(transparentCache.get(resolvedSrc));
      return;
    }

    // Default to the resolved image URL immediately
    setDisplaySrc(resolvedSrc);

    processImageTransparency(resolvedSrc).then((processedUrl) => {
      if (mountedRef.current && processedUrl) {
        setDisplaySrc(processedUrl);
      }
    });

    return () => {
      mountedRef.current = false;
    };
  }, [resolvedSrc]);

  const handleImgError = (e) => {
    if (fallbackSrc && displaySrc !== fallbackSrc) {
      setDisplaySrc(fallbackSrc);
      return;
    }
    if (onError) {
      onError(e);
    }
  };

  return (
    <img
      src={displaySrc}
      alt={alt}
      className={className}
      style={style}
      loading={loading}
      onError={handleImgError}
      {...props}
    />
  );
}
