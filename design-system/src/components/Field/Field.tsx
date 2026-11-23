import type { FormEvent } from "react";
import { useState } from "react";
import { Button } from "../Button/Button";
import "./Field.css";

type FieldProps = {
  label?: string;
  placeholder?: string;
  buttonLabel?: string;
  onSubmit?: (email: string) => void;
};

export function Field({
  label = "Email address",
  placeholder = "you@email.com",
  buttonLabel = "Subscribe",
  onSubmit,
}: FieldProps) {
  const [email, setEmail] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit?.(email);
  }

  return (
    <form className="field" onSubmit={handleSubmit}>
      <input
        className="field__input"
        type="email"
        required
        aria-label={label}
        placeholder={placeholder}
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <Button className="field__submit" type="submit">
        {buttonLabel}
      </Button>
    </form>
  );
}
