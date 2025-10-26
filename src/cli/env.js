const parseEnv = () => {
  let envArray = Object.entries(process.env);
  let envVariables = envArray
    .filter(([key]) => key.startsWith('RSS_'))
    .map(([key, value]) => `${key}=${value}`)
    .join('; ');

    console.log(envVariables);
};

parseEnv();
