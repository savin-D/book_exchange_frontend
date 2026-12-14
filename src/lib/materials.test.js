import { getMaterialImageUrl } from './materials';

describe('getMaterialImageUrl', () => {
  const originalBackendUrl = process.env.REACT_APP_BACKEND_URL;

  afterEach(() => {
    if (originalBackendUrl === undefined) {
      delete process.env.REACT_APP_BACKEND_URL;
    } else {
      process.env.REACT_APP_BACKEND_URL = originalBackendUrl;
    }
  });

  it('returns null when no image is provided', () => {
    expect(getMaterialImageUrl(null)).toBeNull();
  });

  it('keeps absolute image URLs unchanged', () => {
    expect(getMaterialImageUrl('https://covers.example.test/book.jpg'))
      .toBe('https://covers.example.test/book.jpg');
  });

  it('joins relative upload paths to the configured backend without duplicate slashes', () => {
    process.env.REACT_APP_BACKEND_URL = 'https://api.example.test/';

    expect(getMaterialImageUrl('/uploads/book.jpg'))
      .toBe('https://api.example.test/uploads/book.jpg');
  });
});
