// Copyright 2025 Christopher Besch
// This file is published under the MIT license:

// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:

// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.

// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import type { Embeddable } from "./embedding.js";
import type { UnembeddedAsset } from "./immich.js";
import { embedImageOnPool, loadImmichPortfolioWithoutEmbeddingOnPool } from "./worker/worker_pool.js";

export interface Asset extends UnembeddedAsset, Embeddable { };

export async function prepareImmichPortfolio(): Promise<Asset[]> {
    // Do this in a separate worker thread because the network timeout may not be reached in the main thread.
    // TODO: downloading and embedding could be parallelized
    const assetsWithoutEmbedding = await loadImmichPortfolioWithoutEmbeddingOnPool();
    let assets: Asset[] = [];
    for (const a of assetsWithoutEmbedding) {
        assets.push({
            ...a,
            embedding: await embedImageOnPool(a.cachePath),
            listed: true,
        });
    }

    return assets.sort((a, b) => b.rating - a.rating);

    // Doing all at the same time sounds nice but consumes so much memory that the OOM killer is a problem.
    // return await Promise.all(assetsWithoutEmbedding.map(async a => {
    //     return {
    //         ...a,
    //         embedding: await embedImageOnPool(a.cachePath),
    //         listed: true,
    //     };
    // }));
}
