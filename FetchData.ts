export const fetchMessage = () => {
  return new Promise<string>((resolve) => {
    setTimeout(() => resolve("Fetched message!"), 2000);
  });
};

export const wrapPromise = <T>(promise: Promise<T>) => {
  let status = 'pending';
  let result: T;

  const suspender = promise.then(
    (r) => {
      status = 'success';
      result = r;
    },
    (e) => {
      status = 'error';
      result = e;
    }
  );

  return {
    read(): T {
      if (status === 'pending') throw suspender;
      if (status === 'error') throw result;
      return result;
    },
  };
};
