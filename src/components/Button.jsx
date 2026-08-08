import React from 'react'

const Button = ({ text, className = "", onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`cursor-pointer w-fit py-3 px-6 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold transition-all shadow-lg shadow-primary/20 hover:shadow-primary/30 active:scale-95 ${className}`}
        >
            {text}
        </button>
    )
}

export default Button;