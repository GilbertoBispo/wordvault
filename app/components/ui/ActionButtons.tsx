interface TypeActionButtons {
    children: React.ReactNode,
    className?: string,
    onClick?: React.MouseEventHandler<HTMLButtonElement>,
    disabled?: boolean,
    loading?: boolean
};

export default function ActionButtons({ children, className = "", onClick, disabled, loading }: TypeActionButtons){
    return(
        <button disabled={disabled || loading} onClick={onClick} className={`bg-(--background) p-5 rounded-full shadow-2xl ${className}`}>{children}</button>
    );
};