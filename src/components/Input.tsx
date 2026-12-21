interface InputProps {
  label: string;
  placeholder: string;
  id: string;
}

function Input(props: InputProps) {
  return (
    <div>
      <label htmlFor={props.id}>{props.label}</label>
      <input
        id={props.id}
        placeholder={props.placeholder}
      />
    </div>
  );
}

export default Input;