export type DialogOptions = {
  isOpen: boolean;
  OnClose: () => void;
  OnDataCallback: (data: any) => void;
};
