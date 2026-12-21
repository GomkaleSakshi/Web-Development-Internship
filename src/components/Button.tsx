interface ButtonProps {
  title: string;
  onClick: () => void;
}

function Button(props: ButtonProps) {
  return (
    <button type="button" onClick={props.onClick}>
      {props.title}
    </button>
  );
}

export default Button;