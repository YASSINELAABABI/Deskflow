
import React from 'react';

const MasterCardIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 38 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M35.25 0H2.75A2.75 2.75 0 000 2.75v18.5A2.75 2.75 0 002.75 24h32.5A2.75 2.75 0 0038 21.25V2.75A2.75 2.75 0 0035.25 0z" fill="#FFF"/>
        <path d="M12 12a10 10 0 1020 0 10 10 0 00-20 0z" fill="#EB001B"/>
        <path d="M26 12a10 10 0 11-20 0 10 10 0 0120 0z" fill="#F79E1B"/>
        <path d="M23 12a10 10 0 00-11-9.95A10 10 0 0012 21.95 10 10 0 0023 12z" fill="#FF5F00"/>
    </svg>
);

export default MasterCardIcon;
