/**
 * Word / WPS 粘贴：从 HTML 收集 img src，从 RTF 提取内嵌 PNG/JPEG 十六进制数据，
 * 上传后写回 URL。RTF 解析思路参考 CKEditor 5 paste-from-office（MIT）。
 * @see https://github.com/ckeditor/ckeditor5/blob/master/packages/ckeditor5-paste-from-office/src/filters/image.ts
 */

/**
 * @param {string} htmlData
 * @returns {string[]}
 */
export function findAllImgSrcsFromHtml(htmlData) {
  if (!htmlData) return [];
  const imgReg = /<img[^>]+>/gi;
  const tags = htmlData.replace(/[\n\r]/g, ' ').match(imgReg);
  if (!tags) return [];
  const srcArr = [];
  const srcReg = /src\s*=\s*["']([^"']+)["']/i;
  for (let i = 0; i < tags.length; i++) {
    const src = tags[i].match(srcReg);
    if (src) srcArr.push(src[1]);
  }
  return srcArr;
}

/**
 * @param {string} rtfData
 * @returns {{ hex: string; type: string }[]}
 */
export function extractImageDataFromRtf(rtfData) {
  if (!rtfData) {
    return [];
  }

  const regexPictureHeader =
    /{\\pict[\s\S]+?\\bliptag-?\d+(\\blipupi-?\d+)?({\\\*\\blipuid\s?[\da-fA-F]+)?[\s}]*?/;
  const regexPicture = new RegExp('(?:(' + regexPictureHeader.source + '))([\\da-fA-F\\s]+)\\}', 'g');
  const images = rtfData.match(regexPicture);
  const result = [];

  if (images) {
    for (const image of images) {
      let imageType = false;

      if (image.includes('\\pngblip')) {
        imageType = 'image/png';
      } else if (image.includes('\\jpegblip')) {
        imageType = 'image/jpeg';
      }

      if (imageType) {
        result.push({
          hex: image.replace(regexPictureHeader, '').replace(/[^\da-fA-F]/g, ''),
          type: imageType
        });
      }
    }
  }

  return result;
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hexToBlob(hex, mime) {
  const clean = hex.replace(/[^\da-fA-F]/g, '');
  if (clean.length < 4 || clean.length % 2 !== 0) {
    return null;
  }
  const pairs = clean.match(/\w{2}/g);
  if (!pairs) return null;
  const bytes = new Uint8Array(pairs.map(b => parseInt(b, 16)));
  return new Blob([bytes], { type: mime });
}

/**
 * 将 Word 粘贴中的图片按顺序上传并替换 HTML 中的 img src。
 * @param {string} html
 * @param {string[]} imgSrcs findAllImgSrcsFromHtml 结果
 * @param {{ hex: string; type: string }[]} rtfImageData extractImageDataFromRtf 结果
 * @param {(file: File, dir: string) => Promise<{ code: number; data?: { path: string } }>} uploadFile
 * @param {(serverPath: string) => string} resolveUrl 将接口返回的 path 转为可访问 URL
 * @returns {Promise<string>}
 */
export async function uploadWordPasteAndReplaceHtml(html, imgSrcs, rtfImageData, uploadFile, resolveUrl) {
  let result = html;
  const n = Math.min(imgSrcs.length, rtfImageData.length);

  for (let i = 0; i < n; i++) {
    const { hex, type } = rtfImageData[i];
    if (!hex) continue;

    const blob = hexToBlob(hex, type);
    if (!blob || blob.size === 0) continue;

    const ext = type === 'image/png' ? 'png' : 'jpg';
    const file = new File([blob], `word-paste-${i}.${ext}`, { type });

    const res = await uploadFile(file, '/imgs/article');
    if (!res || res.code !== 200 || !res.data || !res.data.path) {
      throw new Error('图片上传失败');
    }

    const url = resolveUrl(res.data.path);
    const oldSrc = imgSrcs[i];
    const re = new RegExp(`(<img[^>]+src=["'])${escapeRegExp(oldSrc)}(["'][^>]*>)`, 'i');
    if (!re.test(result)) continue;
    result = result.replace(re, `$1${url}$2`);
  }

  return result;
}
