const getEnv = (key: string) => {
  const val = process.env[key];

  if (!val) {
    throw new Error(`ENV missing for key: ${key}`);
  }

  return key;
};

export default getEnv;
