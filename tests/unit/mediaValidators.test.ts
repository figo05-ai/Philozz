import { describe, expect, it } from 'vitest';
import {
  ALLOWED_MEDIA_FOLDERS,
  ALLOWED_MEDIA_MIME_TYPES,
  FORBIDDEN_EXECUTABLE_EXTENSIONS,
  validateImageMagicBytes,
  validateMediaMagicBytes,
} from '@/cms/validation/mediaValidators';

const pngHeader = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
const jpegHeader = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0]);
const webpHeader = new Uint8Array([
  0x52, 0x49, 0x46, 0x46, 0x00, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50,
]);
const pdfHeader = new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x37]);

describe('media security validators', () => {
  it('recognises allowed image signatures', () => {
    expect(validateImageMagicBytes(pngHeader)).toMatchObject({ valid: true, detectedFormat: 'image/png' });
    expect(validateImageMagicBytes(jpegHeader)).toMatchObject({ valid: true, detectedFormat: 'image/jpeg' });
    expect(validateImageMagicBytes(webpHeader)).toMatchObject({ valid: true, detectedFormat: 'image/webp' });
  });

  it('rejects a buffer that is not a known image format', () => {
    expect(validateImageMagicBytes(new Uint8Array([0, 1, 2, 3, 4, 5, 6, 7])).valid).toBe(false);
  });

  it('validates PDF headers through the dispatcher', () => {
    expect(validateMediaMagicBytes(pdfHeader, 'application/pdf')).toMatchObject({
      valid: true,
      detectedFormat: 'application/pdf',
    });
  });

  it('allows the expected media types and folders', () => {
    expect(ALLOWED_MEDIA_MIME_TYPES.has('image/webp')).toBe(true);
    expect(ALLOWED_MEDIA_MIME_TYPES.has('application/pdf')).toBe(true);
    expect(ALLOWED_MEDIA_FOLDERS).toEqual(
      expect.arrayContaining(['projects', 'articles', 'photos', 'brand', 'general'])
    );
  });

  it('blocks executable/script extensions', () => {
    for (const extension of ['.php', '.exe', '.js', '.html']) {
      expect(FORBIDDEN_EXECUTABLE_EXTENSIONS.has(extension)).toBe(true);
    }
  });
});
