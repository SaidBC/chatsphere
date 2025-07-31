interface ResponseSuccess<T> {
  success: true;
  data: T;
}

interface ResponseFailure<T> {
  success: false;
  errors: T;
}

interface IErrors {
  [k: string]: string;
}

export type AuthResponse = ResponseSuccess<null> | ResponseFailure<IErrors>;
