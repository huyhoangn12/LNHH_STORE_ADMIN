import { TextField, TextFieldProps, TextFieldVariants } from "@mui/material";
type WhiteTextFieldProps = {
  /**
   * The variant to use.
   * @default 'outlined'
   */
  variant?: TextFieldVariants;
} & Omit<TextFieldProps, "variant">;
export const WhiteTextField: React.FC<WhiteTextFieldProps> = (props) => {
  return (
    <TextField
      {...props}
      sx={{
        "& .MuiInputLabel-root": {
          color: "white", // ✅ Label mặc định trắng
        },
        "& .MuiInputLabel-root.Mui-focused": {
          color: "white", // ✅ Label khi focus cũng trắng
        },
        "& .MuiOutlinedInput-root": {
          "& fieldset": {
            borderColor: "white", // ✅ Viền mặc định trắng
          },
          "&:hover fieldset": {
            borderColor: "white", // ✅ Viền hover trắng
          },
          "&.Mui-focused fieldset": {
            borderColor: "white", // ✅ Viền focus trắng
          },
        },
        "& .MuiInputBase-input": {
          color: "white", // ✅ Text nhập vào trắng
        },
      }}
    />
  );
};
