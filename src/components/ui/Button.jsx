function ButtonPill({children, onClick}){
    return(
        <button onClick={onClick} className="rounded-full bg-green-600 px-2 md:px-4  py-1 md:py-2 text-white text-[11px] lg:text-base inline-flex items-center">
            {children}
        </button>
    )
}
function ButtonPillOrange({
    children, 
    onClick, 
    type="button",
    disabled = false,
    ...props
}){
    return(
        <button 
            type={type}
            onClick={onClick}
            disabled={disabled}
            className="rounded-full w-fit h-fit bg-yellow-300 hover:bg-yellow-400 active:bg-yellow-500 px-2 md:px-4 py-1 md:py-2 font-semibold text-xs lg:text-base inline-flex items-center "
            {...props}
        >
            {children}
        </button>
    )
}
export {ButtonPill, ButtonPillOrange}