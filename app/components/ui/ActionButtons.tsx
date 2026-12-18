interface TypeActionButtons {
    children: React.ReactNode,
    className?: string,
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
};

export default function ActionButtons({ children, className = "", onClick }: TypeActionButtons){
    return(
        <button onClick={onClick} className={`bg-(--background) p-5 rounded-full shadow-2xl ${className}`}>{children}</button>
    );
};