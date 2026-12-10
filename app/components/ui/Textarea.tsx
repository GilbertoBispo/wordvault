interface TypeTextarea {
    className?: string,
    placeholder: string,
    readOnly?: boolean,
    value?: string;
    onChange?: React.ChangeEventHandler<HTMLTextAreaElement>;
};

export default function Textarea({ readOnly, className = "", placeholder, onChange, value }: TypeTextarea) {
    return (
        <textarea className={`w-full h-30 bg-(--background) text-2xl p-5 rounded-2xl border border-(--border-subtle) ${className}`} placeholder={`${placeholder}`} 
        readOnly={readOnly} 
        onChange={onChange} 
        value={value} 
        name="" 
        id="">
        </textarea>
    );
};