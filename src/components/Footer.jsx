import React, { useState } from 'react';
import LeadLogo from '../assets/Logo.png';
import { X } from 'lucide-react';

const Footer = () => {
    const [activeModal, setActiveModal] = useState(null);

    const closeModal = () => setActiveModal(null);

    const renderModalContent = () => {
        if (activeModal === 'privacy') {
            return (
                <>
                    <h3>Privacy Policy</h3>
                    <p>We respect your privacy. Any personal information collected during registration (such as name, email, and phone number) is used solely for the purpose of organizing the National Entrepreneurship Conclave 2026. We ensure that your data is securely stored and is not shared with unauthorized third parties.</p>
                </>
            );
        }
        if (activeModal === 'terms') {
            return (
                <>
                    <h3>Terms of Service</h3>
                    <p>By registering for NEC 2026, you agree to abide by the event's rules and regulations. Registration fees are non-refundable. The organizers reserve the right to make necessary changes to the schedule or venue if required. Participants are expected to maintain professional conduct throughout the event.</p>
                </>
            );
        }
        return null;
    };

    return (
        <footer style={{
            marginTop: '0',
            background: '#0F172A',
            padding: '3rem 1rem',
            textAlign: 'center',
            color: '#94A3B8',
            fontSize: '0.9rem',
            borderTop: '1px solid #1E293B',
            position: 'relative'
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
                    <button onClick={() => setActiveModal('privacy')} className="footer-link-btn">Privacy Policy</button>
                    <button onClick={() => setActiveModal('terms')} className="footer-link-btn">Terms of Service</button>
                    <a href="mailto:nec@lead.ac.in" className="footer-link">Contact Us</a>
                </div>

                <div style={{ fontSize: '0.85rem', opacity: 0.8, marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.2rem', alignItems: 'center' }}>
                    <span style={{ color: '#94A3B8' }}>Designed for Future Entrepreneurs</span>
                    <a
                        href="https://polaroiddosa.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            color: '#FFFFFF',
                            textDecoration: 'none',
                            fontWeight: '600',
                            letterSpacing: '0.02em',
                            transition: 'opacity 0.2s'
                        }}
                    >
                        Designed by polaroiddosa
                    </a>
                </div>
            </div>

            {/* Simple Modal */}
            {activeModal && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <button className="close-btn" onClick={closeModal}><X size={20} /></button>
                        {renderModalContent()}
                    </div>
                </div>
            )}

            <style>{`
                .footer-link, .footer-link-btn {
                    color: #CBD5E1;
                    text-decoration: none;
                    background: none;
                    border: none;
                    font-family: inherit;
                    font-size: inherit;
                    cursor: pointer;
                    padding: 0;
                    transition: color 0.2s, opacity 0.2s;
                    position: relative;
                }
                .footer-link:hover, .footer-link-btn:hover {
                    color: #FFFFFF;
                }
                .footer-link::after, .footer-link-btn::after {
                    content: '';
                    position: absolute;
                    width: 0;
                    height: 1px;
                    bottom: -2px;
                    left: 0;
                    background-color: #38BDF8;
                    transition: width 0.3s;
                }
                .footer-link:hover::after, .footer-link-btn:hover::after {
                    width: 100%;
                }
                .modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.7);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    z-index: 1000;
                    padding: 1rem;
                    backdrop-filter: blur(2px);
                }
                .modal-content {
                    background: white;
                    color: #0F172A;
                    padding: 2rem;
                    border-radius: 12px;
                    max-width: 500px;
                    width: 100%;
                    position: relative;
                    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
                    text-align: left;
                }
                .modal-content h3 {
                    margin-bottom: 1rem;
                    color: #0F172A;
                    font-size: 1.25rem;
                    font-weight: 700;
                }
                .modal-content p {
                    color: #475569;
                    line-height: 1.6;
                }
                .close-btn {
                    position: absolute;
                    top: 1rem;
                    right: 1rem;
                    background: none;
                    border: none;
                    cursor: pointer;
                    color: #64748B;
                    padding: 0.25rem;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.2s;
                }
                .close-btn:hover {
                    background: #F1F5F9;
                    color: #EF4444;
                }
            `}</style>
        </footer>
    );
};

export default Footer;
