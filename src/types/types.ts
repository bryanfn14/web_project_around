export interface UserData {
  name: string;
  about: string;
  avatar: string;
  _id: string;
}

export interface CardData {
  _id: string;
  name: string;
  link: string;
  owner: string;
  createdAt: string;
  isLiked: boolean;
}

export interface CardFormData {
  name: string;
  link: string;
}

export interface FormValues {
  [key: string]: string;
}

export interface FormConfig {
  formSelector: string;
  inputSelector: string;
  inputErrorClass: string;
  submitButtonSelector: string;
  inactiveButtonClass: string;
  errorClass: string;
}

export type Callback = () => void;

export type RendererFunction<T> = (item: T) => HTMLElement;

export type FormCallback = (input: FormValues) => void;

export type DeleteCallback = (_id: string, element: HTMLElement) => void;

export type LikeCardCallback = (_id: string, isLiked: boolean) => void;
