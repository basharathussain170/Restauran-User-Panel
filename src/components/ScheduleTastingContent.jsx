import { useEffect, useRef, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

const tastingTabs = ["Tasting", "Thepla", "Menu Of The Week - Coming Soon"];

const tastingItemsByTab = {
  Tasting: [
    {
      name: "Custom Tasting",
      description: "Minimum booking before 2 weeks. Deposit applies.",
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&auto=format&fit=crop",
    },
    {
      name: "Appetizers",
      description: "Tasting tray of appetizers before final selection.",
      image:
        "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=900&auto=format&fit=crop",
    },
    {
      name: "Dessert Tasting",
      description: "Sample 4 premium desserts from our menu.",
      image:
        "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=900&auto=format&fit=crop",
    },
  ],
  Thepla: [
    {
      name: "Methi Thepla",
      description: "Soft, fresh and travel-ready Gujarati style thepla.",
      image:
        "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=900&auto=format&fit=crop",
    },
    {
      name: "Masala Thepla",
      description: "Spiced thepla tasting platter with chutney.",
      image:
        "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=900&auto=format&fit=crop",
    },
  ],
  "Menu Of The Week - Coming Soon": [
    {
      name: "Chef Special Preview",
      description: "Weekly rotating tasting menu. Coming soon.",
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&auto=format&fit=crop",
    },
  ],
};

const tastingOptions = [
  "Table for 2 - $49.00",
  "Table for 4 - $89.00",
  "Group tasting - $149.00",
];

function parsePrice(optionText) {
  const match = optionText.match(/\$([0-9]+(?:\.[0-9]{1,2})?)/);
  return match ? Number(match[1]) : 0;
}

export default function ScheduleTastingContent() {
  const [activeTab, setActiveTab] = useState(tastingTabs[0]);
  const [orderType, setOrderType] = useState("pickup");
  const [deliveryLocation, setDeliveryLocation] = useState("");
  const [pickupDate, setPickupDate] = useState(null);
  const [deliveryDate, setDeliveryDate] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [cartItems, setCartItems] = useState([]);
  const [modal, setModal] = useState({ open: false, message: "" });
  const [showShareModal, setShowShareModal] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const [showCheckoutInquiryModal, setShowCheckoutInquiryModal] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [inquirySubmitting, setInquirySubmitting] = useState(false);
  const calendarRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target)) {
        setShowCalendar(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = showCheckoutInquiryModal ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showCheckoutInquiryModal]);

  const activeItems = tastingItemsByTab[activeTab] || [];
  const subtotal = cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const tax = Number((subtotal * 0.03).toFixed(2));
  const total = Number((subtotal + tax).toFixed(2));
  const addressLabel = orderType === "pickup" ? "Pickup Address" : "Delivery Address";
  const addressValue =
    orderType === "pickup" ? "324 Commercial St, San Jose, CA" : deliveryLocation;
  const selectedDate = orderType === "pickup" ? pickupDate : deliveryDate;
  const formattedDate = selectedDate
    ? selectedDate.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "";

  const addItem = (item) => {
    const option = selectedOptions[item.name] || "";
    if (!option) {
      setModal({ open: true, message: "Please choose option." });
      return;
    }
    if (!selectedDate) {
      setModal({
        open: true,
        message: orderType === "pickup" ? "Pickup date is required." : "Delivery date is required.",
      });
      return;
    }
    if (orderType === "delivery" && !deliveryLocation.trim()) {
      setModal({ open: true, message: "Delivery location is required." });
      return;
    }

    const id = `${item.name}__${option}`;
    setCartItems((prev) => {
      const existing = prev.find((c) => c.id === id);
      if (!existing) {
        return [
          ...prev,
          {
            id,
            itemName: item.name,
            itemImage: item.image,
            selectedOption: option,
            unitPrice: parsePrice(option),
            quantity: 1,
          },
        ];
      }
      return prev.map((c) => (c.id === id ? { ...c, quantity: c.quantity + 1 } : c));
    });
  };

  const removeCartItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateCartQuantity = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const shareLink = `${window.location.origin}/shared-cart/${encodeURIComponent(
    btoa(JSON.stringify({ cartItems, orderType, date: formattedDate || null, source: "schedule-tasting" })),
  )}`;

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      setCopyStatus("Copied!");
    } catch {
      setCopyStatus("Copy failed");
    }
    setTimeout(() => setCopyStatus(""), 1500);
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(`Check my schedule tasting cart: ${shareLink}`);
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  };

  const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const handleOpenCheckoutInquiry = () => {
    if (cartItems.length === 0) return;
    setShowCheckoutInquiryModal(true);
  };

  const handleInquiryFieldChange = (field, value) => {
    setInquiryForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    const { name, email, phone, message } = inquiryForm;
    if (!name.trim()) {
      setModal({ open: true, message: "Please enter your name." });
      return;
    }
    if (!isValidEmail(email)) {
      setModal({ open: true, message: "Please enter a valid email address." });
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 7) {
      setModal({ open: true, message: "Please enter a valid phone number." });
      return;
    }
    if (!message.trim()) {
      setModal({ open: true, message: "Please enter a message." });
      return;
    }

    const inquiryPayload = {
      source: "schedule-tasting-checkout",
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      message: message.trim(),
      orderType,
      date: formattedDate || null,
      address: addressValue,
      cartItems: cartItems.map((row) => ({
        id: row.id,
        itemName: row.itemName,
        selectedOption: row.selectedOption,
        quantity: row.quantity,
        unitPrice: row.unitPrice,
      })),
      cartSubtotal: subtotal,
      cartTax: tax,
      cartTotal: total,
      submittedAt: new Date().toISOString(),
    };

    try {
      setInquirySubmitting(true);
      // Backend: POST /api/inquiries (or your real endpoint) when ready
      console.info("Schedule tasting checkout inquiry:", inquiryPayload);
      setShowCheckoutInquiryModal(false);
      setInquiryForm({ name: "", email: "", phone: "", message: "" });
      setModal({
        open: true,
        message: "Thank you! Your inquiry was sent. We'll contact you shortly.",
      });
    } finally {
      setInquirySubmitting(false);
    }
  };

  return (
    <section className="bg-[#f7f4ef] pt-24 text-[#1f2937] sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <div
          className="rounded-2xl bg-cover bg-center p-6 sm:p-11 min-h-[240px] sm:min-h-[320px]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&auto=format&fit=crop')",
          }}
        >
          <div className="rounded-xl bg-black/55 p-4 sm:p-6">
            <h2 className="mb-4 text-center font-cinzel text-4xl font-bold text-white">
              Schedule Tasting
            </h2>
            <div className="grid gap-3 md:grid-cols-3">
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-white/90">
                  Order Type
                </p>
                <select
                  value={orderType}
                  onChange={(e) => setOrderType(e.target.value)}
                  className="w-full rounded border border-white/40 bg-white/10 p-2 text-white"
                >
                  <option value="pickup" style={{ color: "#111827", backgroundColor: "#ffffff" }}>
                    Pickup
                  </option>
                  <option value="delivery" style={{ color: "#111827", backgroundColor: "#ffffff" }}>
                    Delivery
                  </option>
                </select>
              </div>
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-white/90">
                  {addressLabel}
                </p>
                {orderType === "pickup" ? (
                  <input
                    className="w-full rounded border border-white/40 bg-white/10 p-2 text-white"
                    value={addressValue}
                    readOnly
                  />
                ) : (
                  <input
                    className="w-full rounded border border-white/40 bg-white/10 p-2 text-white placeholder:text-white/70"
                    placeholder="Enter A Location"
                    value={deliveryLocation}
                    onChange={(e) => setDeliveryLocation(e.target.value)}
                  />
                )}
              </div>
              <div className="relative z-30" ref={calendarRef}>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-white/90">
                  {orderType === "pickup" ? "Pickup Date" : "Delivery Date"}
                </p>
                <input
                  readOnly
                  onClick={() => setShowCalendar((prev) => !prev)}
                  className="w-full cursor-pointer rounded border border-white/40 bg-white/10 p-2 text-white placeholder:text-white/70"
                  placeholder={orderType === "pickup" ? "Pickup Date" : "Delivery Date"}
                  value={formattedDate}
                />
                {showCalendar && (
                  <div className="absolute right-0 z-20 mt-2 overflow-hidden rounded-xl bg-white p-2 shadow-xl">
                    <Calendar
                      onChange={(date) => {
                        if (orderType === "pickup") setPickupDate(date);
                        else setDeliveryDate(date);
                        setShowCalendar(false);
                      }}
                      value={selectedDate}
                    />
                  </div>
                )}
              </div>
            </div>
            <p className="mt-4 text-center text-sm text-white/90">
              Explore our guide before placing an order. Vegan/Jain/Allergen options available.
            </p>
          </div>
        </div>

        <h2 className="mt-8 font-cinzel text-3xl font-bold text-[#DA8700]">Schedule Tasting</h2>
        <div className="mt-4 flex flex-wrap gap-3 pb-2">
          {tastingTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-sm ${
                activeTab === tab
                  ? "border-[#DA8700] bg-[#DA8700] text-white"
                  : "border-[#DA8700]/30 bg-white text-[#4b5563]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-2">
            {activeItems.map((item) => (
              <article
                key={item.name}
                className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white"
              >
                <img src={item.image} alt={item.name} className="h-44 w-full object-cover" />
                <div className="p-4">
                  <h3 className="font-cinzel text-xl font-bold">{item.name}</h3>
                  <p className="mt-2 text-sm text-[#6b7280]">{item.description}</p>
                  <div className="mt-3 flex items-center gap-2">
                    <select
                      value={selectedOptions[item.name] || ""}
                      onChange={(e) =>
                        setSelectedOptions((prev) => ({ ...prev, [item.name]: e.target.value }))
                      }
                      className="flex-1 rounded border border-[#d1d5db] p-2 text-sm"
                    >
                      <option value="">Select one</option>
                      {tastingOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => addItem(item)}
                      className="rounded bg-[#DA8700] px-4 py-2 text-sm font-semibold text-white"
                    >
                      ADD
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className="rounded-2xl border border-[#e5e7eb] bg-white p-5">
            <h3 className="font-cinzel text-2xl font-bold">Order Summary</h3>
            {cartItems.length === 0 ? (
              <p className="mt-4 text-[#374151]">No products in the cart.</p>
            ) : (
              <div className="mt-4">
                <div className="max-h-[300px] space-y-4 overflow-auto pr-1">
                  {cartItems.map((item) => (
                    <div key={item.id} className="border-b border-[#f1f5f9] pb-3">
                      <div className="flex gap-3">
                        <img src={item.itemImage} alt={item.itemName} className="h-12 w-14 rounded object-cover" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-cinzel text-lg font-semibold leading-5">
                              {item.itemName}
                            </p>
                            <button
                              onClick={() => removeCartItem(item.id)}
                              className="text-xs text-[#9ca3af] hover:text-[#ef4444]"
                            >
                              Remove
                            </button>
                          </div>
                          <p className="mt-1 text-xs text-[#6b7280]">{item.selectedOption}</p>
                          <div className="mt-2 flex items-center gap-2">
                            <button
                              onClick={() => updateCartQuantity(item.id, -1)}
                              className="h-7 w-7 rounded bg-[#e58f6a] text-white"
                            >
                              -
                            </button>
                            <span className="w-6 text-center font-semibold">{item.quantity}</span>
                            <button
                              onClick={() => updateCartQuantity(item.id, 1)}
                              className="h-7 w-7 rounded bg-[#e58f6a] text-white"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 space-y-2 border-t border-[#e5e7eb] pt-3 text-sm">
                  <div className="flex justify-between"><span>Subtotal:</span><span>${subtotal.toFixed(2)}</span></div>
                  <div className="flex justify-between"><span>Tax:</span><span>${tax.toFixed(2)}</span></div>
                  <div className="flex justify-between font-semibold"><span>Total order:</span><span>${total.toFixed(2)} USD</span></div>
                </div>
                <button
                  type="button"
                  onClick={handleOpenCheckoutInquiry}
                  className="mt-4 w-full rounded-xl bg-[#da8700] py-3 font-cinzel font-bold text-white hover:bg-[#b96f00]"
                >
                  CHECKOUT
                </button>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setShowShareModal(true)}
                    className="rounded-xl bg-[#e58f6a] py-2 text-sm font-semibold text-white"
                  >
                    SHARE CART
                  </button>
                  <button
                    onClick={() => setCartItems([])}
                    className="rounded-xl bg-[#e58f6a] py-2 text-sm font-semibold text-white"
                  >
                    EMPTY CART
                  </button>
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>

      {modal.open && (
        <div className="fixed inset-0 z-[135] flex items-center justify-center bg-black/45 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-2xl">
            <p className="font-cinzel text-2xl font-semibold text-[#1f2937]">{modal.message}</p>
            <button
              onClick={() => setModal({ open: false, message: "" })}
              className="mt-6 rounded-lg bg-[#DA8700] px-8 py-2 font-cinzel text-sm font-bold uppercase tracking-wider text-white"
            >
              OK
            </button>
          </div>
        </div>
      )}

      {showCheckoutInquiryModal && (
        <div className="fixed inset-0 z-[125] flex items-center justify-center overflow-y-auto bg-black/50 px-4 py-8">
          <div
            className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tasting-inquiry-title"
          >
            <button
              type="button"
              onClick={() => setShowCheckoutInquiryModal(false)}
              className="absolute right-4 top-4 text-2xl leading-none text-[#6b7280] hover:text-[#111827]"
              aria-label="Close inquiry form"
            >
              ×
            </button>
            <h2
              id="tasting-inquiry-title"
              className="pr-8 font-cinzel text-2xl font-bold text-[#DA8700]"
            >
              Checkout inquiry
            </h2>
            <p className="mt-2 text-sm text-[#6b7280]">
              Tell us how to reach you about this tasting order (${total.toFixed(2)} total).
            </p>
            <form onSubmit={handleInquirySubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="tasting-inquiry-name" className="mb-1 block text-sm font-semibold text-[#374151]">
                  Name
                </label>
                <input
                  id="tasting-inquiry-name"
                  type="text"
                  autoComplete="name"
                  value={inquiryForm.name}
                  onChange={(e) => handleInquiryFieldChange("name", e.target.value)}
                  className="w-full rounded-lg border border-[#e5e7eb] px-3 py-2 text-[#111827] outline-none ring-[#DA8700] focus:ring-2"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label htmlFor="tasting-inquiry-email" className="mb-1 block text-sm font-semibold text-[#374151]">
                  Email
                </label>
                <input
                  id="tasting-inquiry-email"
                  type="email"
                  autoComplete="email"
                  value={inquiryForm.email}
                  onChange={(e) => handleInquiryFieldChange("email", e.target.value)}
                  className="w-full rounded-lg border border-[#e5e7eb] px-3 py-2 text-[#111827] outline-none ring-[#DA8700] focus:ring-2"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="tasting-inquiry-phone" className="mb-1 block text-sm font-semibold text-[#374151]">
                  Phone
                </label>
                <input
                  id="tasting-inquiry-phone"
                  type="tel"
                  autoComplete="tel"
                  value={inquiryForm.phone}
                  onChange={(e) => handleInquiryFieldChange("phone", e.target.value)}
                  className="w-full rounded-lg border border-[#e5e7eb] px-3 py-2 text-[#111827] outline-none ring-[#DA8700] focus:ring-2"
                  placeholder="Your phone number"
                />
              </div>
              <div>
                <label htmlFor="tasting-inquiry-message" className="mb-1 block text-sm font-semibold text-[#374151]">
                  Message
                </label>
                <textarea
                  id="tasting-inquiry-message"
                  rows={4}
                  value={inquiryForm.message}
                  onChange={(e) => handleInquiryFieldChange("message", e.target.value)}
                  className="w-full resize-y rounded-lg border border-[#e5e7eb] px-3 py-2 text-[#111827] outline-none ring-[#DA8700] focus:ring-2"
                  placeholder="Preferred time, party size, dietary notes…"
                />
              </div>
              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowCheckoutInquiryModal(false)}
                  className="rounded-lg border border-[#d1d5db] px-6 py-2.5 font-cinzel text-sm font-semibold text-[#374151] hover:bg-[#f9fafb]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={inquirySubmitting}
                  className="rounded-lg bg-[#DA8700] px-6 py-2.5 font-cinzel text-sm font-bold uppercase tracking-wider text-white hover:bg-[#b96f00] disabled:opacity-60"
                >
                  {inquirySubmitting ? "Sending…" : "Send inquiry"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showShareModal && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center bg-black/45 px-4">
          <div className="w-full max-w-md rounded-xl bg-white p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-cinzel text-lg font-semibold">Share Your Cart</p>
              <button
                onClick={() => setShowShareModal(false)}
                className="text-xl text-gray-500"
              >
                ×
              </button>
            </div>
            <input
              readOnly
              value={shareLink}
              className="w-full rounded border border-gray-300 p-2 text-sm"
            />
            <div className="mt-3 grid grid-cols-2 gap-3">
              <button
                onClick={handleCopyShareLink}
                className="rounded bg-[#e91e63] py-2 text-sm font-bold text-white"
              >
                {copyStatus || "COPY LINK"}
              </button>
              <button
                onClick={handleWhatsAppShare}
                className="rounded bg-[#25d366] py-2 text-sm font-bold text-white"
              >
                WHATSAPP
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
