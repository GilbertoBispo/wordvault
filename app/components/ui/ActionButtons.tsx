interface TypeActionButtons {
    children: React.ReactNode,
    className?: string,
};

export default function ActionButtons({ children, className = "" }: TypeActionButtons){
    return(
        <button className={`bg-(--background) p-5 rounded-full shadow-2xl ${className}`}>{children}</button>
    );
};