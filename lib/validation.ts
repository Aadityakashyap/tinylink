const CODE_REGEX = /^[A-Za-z0-9]{6,8}$/;

export const isValidCode = (code: string) => {
  return CODE_REGEX.test(code);
};

export const isValidUrl = (url: string) => {
  try {
    const u = new URL(url);
    return ["http:", "https:"].includes(u.protocol);
  } catch {
    return false;
  }
};
