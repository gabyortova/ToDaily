import "./Logo.scss";

const Logo = () => {
    return (
        <div className="sidebar-brand">
            <span className="sidebar-brand__pill" aria-label="ToDaily">
                ToDa
                <span className="sidebar-brand__i">
                    <svg
                        className="sidebar-brand__check"
                        viewBox="0 0 12 10"
                        fill="none"
                        aria-hidden="true"
                    >
                        <path
                            d="M1 5L4.5 8.5L11 1.5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    ı
                </span>
                ly
            </span>
        </div>
    );
};

export default Logo;