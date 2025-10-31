export interface FormErrorProps {
  message: string | undefined;
}
export const FormError: React.FC<FormErrorProps> = ({ message }) => {
  return (
    <p
      style={{
        color: "red",
        height: "10px",
        fontSize: "12px",
        fontWeight: "bold",
        marginBottom: "10px",
      }}
    >
      {message}
    </p>
  );
};
