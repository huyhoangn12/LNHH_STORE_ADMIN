export const WhiteSelectBox = {
  marginTop: 1,
  "& .MuiInputLabel-root": {
    color: "white", // ✅ Label màu trắng
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "white", // ✅ Label khi focus cũng trắng
  },
  "& .MuiOutlinedInput-root": {
    color: "white", // ✅ Text màu trắng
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
  "& .MuiSelect-icon": {
    color: "white", // ✅ Icon dropdown màu trắng
  },
};
