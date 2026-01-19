import React from 'react';
import LeadLogo from '../assets/Logo.png';

const Footer = () => {
    const handleLinkClick = (e, title) => {
        e.preventDefault();
        alert(`${title} - Content coming soon!`);
    };

    return (
        <footer style={{
            marginTop: '0',
            background: '#0F172A',
            padding: '3rem 1rem',
            textAlign: 'center',
            color: '#94A3B8',
            fontSize: '0.9rem',
            borderTop: '1px solid #1E293B'
        }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <img src={LeadLogo} alt="LEAD" style={{ height: '32px', opacity: 0.9 }} />
                    <span style={{ fontWeight: '500', letterSpacing: '0.02em', color: '#F1F5F9' }}>
                        &copy; 2026 LEAD College of Management
                    </span>
                </div>

                <div style={{
                    display: 'flex',
                    gap: '2rem',
                    flexWrap: 'wrap',
                    justifyContent: 'center'
                }}>
                    <a href="#" onClick={(e) => handleLinkClick(e, 'Privacy Policy')} className="footer-link">Privacy Policy</a>
                    <a href="#" onClick={(e) => handleLinkClick(e, 'Terms of Service')} className="footer-link">Terms of Service</a>
                    <a href="mailto:nec@lead.ac.in" className="footer-link">Contact Us</a>
                </div>

                <div style={{ fontSize: '0.8rem', opacity: 0.6, marginTop: '1rem' }}>
                    Designed for Future Entrepreneurs
                </div>
            </div>

            <style>{`
                .footer-link {
                    color: #CBD5E1;
                    text-decoration: none;
                    transition: color 0.2s;
                    position: relative;
                }
                .footer-link:hover {
                    color: #FFFFFF;
                }
                .footer-link::after {
                    content: '';
                    position: absolute;
                    width: 0;
                    height: 1px;
                    bottom: -2px;
                    left: 0;
                    background-color: #38BDF8;
                    transition: width 0.3s;
                }
                .footer-link:hover::after {
                    width: 100%;
                }
            `}</style>
        </footer>
    );
};

export default Footer;
