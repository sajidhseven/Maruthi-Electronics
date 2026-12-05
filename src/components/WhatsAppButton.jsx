import React from 'react';

export default function WhatsAppButton() {
  const phoneNumber = '919948189088';
  const message = encodeURIComponent('Hi Maruthi Electronics, I have an inquiry.');
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <>
      <style>{`
        .floating-whatsapp-btn {
          position: fixed;
          bottom: 26px;
          right: 26px;
          z-index: 9999;
          width: 58px;
          height: 58px;
          border-radius: 50%;
          background: #25D366;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 18px rgba(37, 211, 102, 0.45), 0 2px 6px rgba(0, 0, 0, 0.15);
          text-decoration: none;
          transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease;
          outline: none;
          cursor: pointer;
        }

        .floating-whatsapp-btn:hover {
          transform: scale(1.1) translateY(-2px);
          box-shadow: 0 8px 26px rgba(37, 211, 102, 0.6), 0 4px 10px rgba(0, 0, 0, 0.2);
        }

        .floating-whatsapp-btn:active {
          transform: scale(0.96);
        }

        /* Ambient ripple animation */
        .floating-whatsapp-btn::before {
          content: '';
          position: absolute;
          inset: -3px;
          border-radius: 50%;
          border: 2px solid rgba(37, 211, 102, 0.65);
          animation: whatsapp-pulse 2.2s infinite;
          pointer-events: none;
        }

        @keyframes whatsapp-pulse {
          0% {
            transform: scale(1);
            opacity: 0.8;
          }
          70% {
            transform: scale(1.35);
            opacity: 0;
          }
          100% {
            transform: scale(1.35);
            opacity: 0;
          }
        }

        /* Tooltip on hover */
        .floating-whatsapp-tooltip {
          position: absolute;
          right: calc(100% + 14px);
          top: 50%;
          transform: translateY(-50%);
          background: #082A4A;
          color: #ffffff;
          font-family: inherit;
          font-size: 13px;
          font-weight: 600;
          padding: 6px 14px;
          border-radius: 20px;
          white-space: nowrap;
          pointer-events: none;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.2s ease, transform 0.2s ease;
          box-shadow: 0 4px 12px rgba(8, 42, 74, 0.18);
        }

        .floating-whatsapp-tooltip::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 100%;
          transform: translateY(-50%);
          border-width: 5px;
          border-style: solid;
          border-color: transparent transparent transparent #082A4A;
        }

        .floating-whatsapp-btn:hover .floating-whatsapp-tooltip {
          opacity: 1;
          visibility: visible;
          transform: translateY(-50%) translateX(-2px);
        }

        @media (max-width: 640px) {
          .floating-whatsapp-btn {
            bottom: 20px;
            right: 20px;
            width: 52px;
            height: 52px;
          }
          .floating-whatsapp-tooltip {
            display: none;
          }
        }
      `}</style>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp-btn"
        aria-label="Chat with Maruthi Electronics on WhatsApp"
        title="Chat on WhatsApp"
      >
        <span className="floating-whatsapp-tooltip">Chat with us</span>
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12.031 2C6.516 2 2.025 6.488 2.025 12c0 1.956.564 3.864 1.637 5.513L2 22l4.63-1.616A9.972 9.972 0 0012.031 22C17.546 22 22.037 17.512 22.037 12s-4.491-10-10.006-10zm5.834 14.175c-.244.686-1.42 1.317-1.968 1.399-.514.077-1.18.11-1.908-.124-.442-.142-1.011-.334-1.745-.653-3.08-1.336-5.09-4.436-5.244-4.64-.153-.205-1.25-1.666-1.25-3.172 0-1.506.786-2.247 1.066-2.553.28-.306.61-.383.813-.383.203 0 .407.002.585.011.189.009.442-.072.69.525.255.614.869 2.122.946 2.276.077.153.128.334.025.538-.102.204-.153.332-.305.51-.153.179-.322.399-.46.536-.153.153-.312.32-.134.626.178.306.79 1.305 1.696 2.112 1.164 1.037 2.146 1.359 2.451 1.512.305.153.484.128.662-.077.178-.204.764-.893.968-1.2.203-.306.407-.255.687-.153.28.102 1.777.838 2.082.991.305.153.509.23.585.357.076.127.076.739-.168 1.425z" />
        </svg>
      </a>
    </>
  );
}

