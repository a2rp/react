// SubmitButton reads the nearest form action's pending state with useFormStatus.
import { useFormStatus } from "react-dom";
import { TbArrowRight, TbLoader2 } from "react-icons/tb";

const SubmitButton = ({ label = "Send request" }) => {
    const { pending } = useFormStatus();

    return (
        <button className="button-primary" disabled={pending} type="submit">
            {pending ? (
                <>
                    <TbLoader2 aria-hidden="true" className="spin" /> Sending request
                </>
            ) : (
                <>
                    {label} <TbArrowRight aria-hidden="true" />
                </>
            )}
        </button>
    );
};

export default SubmitButton;
