import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'

const contacts = [
  { href: 'tel:0935262648', label: 'Gọi điện', icon: Phone, className: 'is-phone' },
  { href: 'https://zalo.me', label: 'Chat Zalo', icon: MessageCircle, className: 'is-zalo' },
  { href: 'mailto:Ntj.danang@gmail.com', label: 'Gửi email', icon: Mail, className: 'is-mail' },
  { href: '#map', label: 'Xem bản đồ', icon: MapPin, className: 'is-map' },
]

function FloatingContact() {
  return (
    <div className="floating-contact">
      {contacts.map((contact) => {
        const Icon = contact.icon
        return (
          <a
            key={contact.label}
            className={`floating-contact__item ${contact.className}`}
            href={contact.href}
            aria-label={contact.label}
          >
            <Icon size={19} />
          </a>
        )
      })}
    </div>
  )
}

export default FloatingContact
