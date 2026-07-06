// כפתור וואטסאפ צף — קבוע בצד ימין, כפי שכרמית ביקשה
export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/972523770476?text=%D7%94%D7%99%D7%99%20%D7%9B%D7%A8%D7%9E%D7%99%D7%AA%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A9%D7%99%D7%97%D7%AA%20%D7%99%D7%99%D7%A2%D7%95%D7%A5"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="שליחת הודעת וואטסאפ לכרמית"
      className="group fixed bottom-6 right-6 z-[95] flex items-center gap-3 rounded-full bg-[#25D366] py-3 pl-5 pr-4 text-white shadow-pop transition-all duration-300 hover:scale-[1.05]"
    >
      <svg viewBox="0 0 32 32" className="h-8 w-8 fill-current" aria-hidden="true">
        <path d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.2 1.6 6L4 29l8.2-1.5c1.2.6 2.5.9 3.8.9 6.6 0 12-5.4 12-12S22.6 3 16 3zm0 22c-1.2 0-2.4-.3-3.5-.8l-.6-.3-4.9.9 1-4.7-.3-.6C6.6 18 6 16.5 6 15c0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 10-10 10zm5.5-7.5c-.3-.2-1.8-.9-2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3z" />
      </svg>
      <span className="max-w-0 overflow-hidden whitespace-nowrap font-bold transition-all duration-500 group-hover:max-w-[200px]">
        דברו איתי בוואטסאפ
      </span>
    </a>
  )
}
