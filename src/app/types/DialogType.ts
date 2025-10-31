export type DialogType<T> = {
  object: T | undefined;
  isOpen: boolean;
  OnClose: () => void;
  Callback?: (object: T) => void;
  FormDataCallback?: (form_data: FormData) => void;
};
