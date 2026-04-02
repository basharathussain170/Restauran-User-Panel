import { useEffect, useRef, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { addCateringItemToCart, fetchCateringCatalog } from "../api/cateringApi";
import cateringbanner from '../assets/catering-banner.png';
import cateringbanner2 from '../assets/catering-banner2.jpg'
const fallbackCategories = [
  "Chaat",
  "Appetizers",
  "Appetizers tandoor se",
  "Main course",
  "Main course nonveg",
  "Rice and biryani",
  "Naan and bread",
  "Indo Chinese",
  "Italian",
  "Desert",
  "Accompaniment",
];

const fallbackItemsByCategory = {
  Chaat: [
    { name: "Dahi Papdi Chaat", tag: "V" },
    { name: "Pani Puri", tag: "V" },
    { name: "Sev Puri", tag: "V" },
    { name: "Ragda Patties", tag: "V" },
  ],
  Appetizers: [
    { name: "Paneer Tikka", tag: "J V" },
    { name: "Veg Spring Roll", tag: "V" },
    { name: "Hara Bhara Kebab", tag: "V" },
    { name: "Crispy Corn", tag: "V" },
  ],
  "Appetizers tandoor se": [
    { name: "Paneer Malai Tikka", tag: "J V" },
    { name: "Hariyali Paneer Tikka", tag: "J V" },
    { name: "Veg Seekh Kebab", tag: "V" },
    { name: "Tandoori Mushroom", tag: "V" },
  ],
  "Main course": [
    { name: "Paneer Butter Masala", tag: "J V" },
    { name: "Dal Makhani", tag: "J V" },
    { name: "Malai Kofta", tag: "J V" },
    { name: "Mix Veg Curry", tag: "J V" },
  ],
  "Main course nonveg": [
    { name: "Butter Chicken", tag: "N" },
    { name: "Chicken Tikka Masala", tag: "N" },
    { name: "Mutton Rogan Josh", tag: "N" },
    { name: "Fish Curry", tag: "N" },
  ],
  "Rice and biryani": [
    { name: "Jeera Rice", tag: "J V" },
    { name: "Veg Biryani", tag: "J V" },
    { name: "Chicken Biryani", tag: "N" },
    { name: "Mutton Biryani", tag: "N" },
  ],
  "Naan and bread": [
    { name: "Butter Naan", tag: "V" },
    { name: "Garlic Naan", tag: "V" },
    { name: "Tandoori Roti", tag: "V" },
    { name: "Lachha Paratha", tag: "V" },
  ],
  "Indo Chinese": [
    { name: "Veg Hakka Noodles", tag: "V" },
    { name: "Paneer Chilli", tag: "V" },
    { name: "Veg Manchurian", tag: "V" },
    { name: "Schezwan Fried Rice", tag: "V" },
  ],
  Italian: [
    { name: "Penne Arrabbiata", tag: "V" },
    { name: "White Sauce Pasta", tag: "V" },
    { name: "Cheese Lasagna", tag: "V" },
    { name: "Bruschetta", tag: "V" },
  ],
  Desert: [
    { name: "Gulab Jamun", tag: "J" },
    { name: "Rasmalai", tag: "J" },
    { name: "Gajar Halwa", tag: "J" },
    { name: "Moong Dal Halwa", tag: "J" },
  ],
  Accompaniment: [
    { name: "Green Salad", tag: "V" },
    { name: "Mix Raita", tag: "J V" },
    { name: "Papad", tag: "V" },
    { name: "Pickle & Chutney", tag: "V" },
  ],
};

const fallbackServingOptions = [
  "Full tray - $210.00 (50 ct)",
  "Half tray - $85.00 (20 ct)",
];

const itemImages = {
  "Kaju Katri Cheesecake":
    "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=900&auto=format&fit=crop",
  "Mango Cheesecake":
    "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900&auto=format&fit=crop",
  "Saffron Tres Leches":
    "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=900&auto=format&fit=crop",
  "Rose Milk Cake":
    "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=900&auto=format&fit=crop",
  "Paneer Tikka":
    "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=900&auto=format&fit=crop",
  "Veg Spring Roll":
    "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=900&auto=format&fit=crop",
  "Hara Bhara Kebab":
    "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=900&auto=format&fit=crop",
  "Crispy Corn":
    "https://images.unsplash.com/photo-1515516969-d4008cc6241a?w=900&auto=format&fit=crop",
  "Dahi Papdi Chaat":
    "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&auto=format&fit=crop",
  "Pani Puri":
    "https://images.unsplash.com/photo-1606491956395-8f3b6f5fcef9?w=900&auto=format&fit=crop",
  "Sev Puri":
    "https://images.unsplash.com/photo-1606491048802-8342506b43a1?w=900&auto=format&fit=crop",
  "Ragda Patties":
    "https://images.unsplash.com/photo-1601050690117-5e5f4f49f2d8?w=900&auto=format&fit=crop",
  "Pav-Bhaji":
    "https://images.unsplash.com/photo-1596797038530-2c107aa2d2c6?w=900&auto=format&fit=crop",
  "Tawa Pulav":
    "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?w=900&auto=format&fit=crop",
  "Bombay Vadapav":
    "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=900&auto=format&fit=crop",
  "Butter Vadapav":
    "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=900&auto=format&fit=crop",
  "Veg Hakka Noodles":
    "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=900&auto=format&fit=crop",
  "Paneer Chilli":
    "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=900&auto=format&fit=crop",
  "Veg Manchurian":
    "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=900&auto=format&fit=crop",
  "Schezwan Fried Rice":
    "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=900&auto=format&fit=crop",
  "Paneer Butter Masala":
    "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=900&auto=format&fit=crop",
  "Dal Makhani":
    "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900&auto=format&fit=crop",
  "Malai Kofta":
    "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=900&auto=format&fit=crop",
  "Mix Veg Curry":
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&auto=format&fit=crop",
  "Penne Arrabbiata":
    "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=900&auto=format&fit=crop",
  "White Sauce Pasta":
    "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=900&auto=format&fit=crop",
  "Cheese Lasagna":
    "https://images.unsplash.com/photo-1619895092538-128341789043?w=900&auto=format&fit=crop",
  Bruschetta:
    "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=900&auto=format&fit=crop",
  "Butter Naan":
    "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=900&auto=format&fit=crop",
  "Garlic Naan":
    "https://images.unsplash.com/photo-1601050690117-94f5f6fa97f0?w=900&auto=format&fit=crop",
  "Tandoori Roti":
    "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=900&auto=format&fit=crop",
  "Lachha Paratha":
    "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=900&auto=format&fit=crop",
  "Dal Tadka":
    "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900&auto=format&fit=crop",
  "Gujarati Kadhi":
    "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&auto=format&fit=crop",
  "Punjabi Kadhi":
    "https://images.unsplash.com/photo-1601050690117-5e5f4f49f2d8?w=900&auto=format&fit=crop",
  "Jeera Rice":
    "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=900&auto=format&fit=crop",
  "Veg Pulao":
    "https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?w=900&auto=format&fit=crop",
  "Veg Biryani":
    "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=900&auto=format&fit=crop",
  "Steamed Rice":
    "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=900&auto=format&fit=crop",
  "Gulab Jamun":
    "https://images.unsplash.com/photo-1601050690117-5e5f4f49f2d8?w=900&auto=format&fit=crop",
  Rasmalai:
    "https://images.unsplash.com/photo-1612197521241-1b0a8c0f6f08?w=900&auto=format&fit=crop",
  "Gajar Halwa":
    "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=900&auto=format&fit=crop",
  "Moong Dal Halwa":
    "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=900&auto=format&fit=crop",
  "Mango Lassi":
    "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=900&auto=format&fit=crop",
  "Masala Chaas":
    "https://images.unsplash.com/photo-1553530979-7ee52a2670c4?w=900&auto=format&fit=crop",
  Jaljeera:
    "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=900&auto=format&fit=crop",
  "Rose Milk":
    "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=900&auto=format&fit=crop",
};

function parsePrice(optionText) {
  const match = optionText.match(/\$([0-9]+(?:\.[0-9]{1,2})?)/);
  return match ? Number(match[1]) : 0;
}

export default function CateringLandingContent() {
  const [categories, setCategories] = useState(fallbackCategories);
  const [itemsByCategory, setItemsByCategory] = useState(fallbackItemsByCategory);
  const [servingOptions, setServingOptions] = useState(fallbackServingOptions);
  const [activeCategory, setActiveCategory] = useState(fallbackCategories[0]);
  const [orderType, setOrderType] = useState("pickup");
  const [deliveryLocation, setDeliveryLocation] = useState("");
  const [pickupDate, setPickupDate] = useState(null);
  const [deliveryDate, setDeliveryDate] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedOptionsByItem, setSelectedOptionsByItem] = useState({});
  const [cartItems, setCartItems] = useState([]);
  const [addingItemName, setAddingItemName] = useState("");
  const [alertModal, setAlertModal] = useState({ open: false, message: "" });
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
    async function loadCatalog() {
      const remoteCatalog = await fetchCateringCatalog();
      if (!remoteCatalog) return;

      const remoteCategories = Array.isArray(remoteCatalog.categories)
        ? remoteCatalog.categories
        : [];
      const remoteItemsByCategory =
        remoteCatalog.itemsByCategory && typeof remoteCatalog.itemsByCategory === "object"
          ? remoteCatalog.itemsByCategory
          : {};
      const remoteServingOptions = Array.isArray(remoteCatalog.servingOptions)
        ? remoteCatalog.servingOptions
        : [];

      if (remoteCategories.length > 0) {
        setCategories(remoteCategories);
        setActiveCategory((current) =>
          remoteCategories.includes(current) ? current : remoteCategories[0],
        );
      }
      if (Object.keys(remoteItemsByCategory).length > 0) {
        setItemsByCategory(remoteItemsByCategory);
      }
      if (remoteServingOptions.length > 0) {
        setServingOptions(remoteServingOptions);
      }
    }

    loadCatalog();
  }, []);

  useEffect(() => {
    document.body.style.overflow = showCheckoutInquiryModal ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showCheckoutInquiryModal]);

  const addressLabel =
    orderType === "pickup" ? "Pickup Address" : "Delivery Address";
  const addressValue =
    orderType === "pickup"
      ? "324 Commercial St, San Jose, CA"
      : deliveryLocation;
  const selectedDate = orderType === "pickup" ? pickupDate : deliveryDate;
  const formattedDate = selectedDate
    ? selectedDate.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "";
  const activeItems = itemsByCategory[activeCategory] || [];
  const cartSubtotal = cartItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  );
  const cartTax = Number((cartSubtotal * 0.03).toFixed(2));
  const cartTotal = Number((cartSubtotal + cartTax).toFixed(2));

  const handleOptionChange = (itemName, option) => {
    setSelectedOptionsByItem((prev) => ({ ...prev, [itemName]: option }));
  };

  const handleAddItem = async (item) => {
    const selectedOption = selectedOptionsByItem[item.name] || "";

    if (!selectedOption) {
      setAlertModal({ open: true, message: "Please choose dish type first." });
      return;
    }

    if (!selectedDate) {
      setAlertModal({
        open: true,
        message:
          orderType === "pickup"
            ? "Pickup date is required."
            : "Delivery date is required.",
      });
      return;
    }

    if (orderType === "delivery" && !deliveryLocation.trim()) {
      setAlertModal({
        open: true,
        message: "Delivery location is required.",
      });
      return;
    }

    const payload = {
      id: `${item.name}__${selectedOption}`,
      category: activeCategory,
      itemName: item.name,
      itemTag: item.tag || "",
      itemImage:
        item.image ||
        itemImages[item.name] ||
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&auto=format&fit=crop",
      selectedOption,
      unitPrice: parsePrice(selectedOption),
      quantity: 1,
      orderType,
      address: addressValue,
      date: formattedDate || null,
      source: "catering-by-tray",
      requestedAt: new Date().toISOString(),
    };

    try {
      setAddingItemName(item.name);
      await addCateringItemToCart(payload);
      setCartItems((prev) => {
        const existing = prev.find((cartItem) => cartItem.id === payload.id);
        if (!existing) return [...prev, payload];
        return prev.map((cartItem) =>
          cartItem.id === payload.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem,
        );
      });
    } catch (error) {
      // Keep UI resilient while backend is being integrated.
      console.error("Failed to add catering item:", error);
    } finally {
      setAddingItemName("");
    }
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
    btoa(JSON.stringify({ cartItems, orderType, date: formattedDate || null })),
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
    const text = encodeURIComponent(`Check my catering cart: ${shareLink}`);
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
      setAlertModal({ open: true, message: "Please enter your name." });
      return;
    }
    if (!isValidEmail(email)) {
      setAlertModal({ open: true, message: "Please enter a valid email address." });
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 7) {
      setAlertModal({ open: true, message: "Please enter a valid phone number." });
      return;
    }
    if (!message.trim()) {
      setAlertModal({ open: true, message: "Please enter a message." });
      return;
    }

    const inquiryPayload = {
      source: "catering-by-tray-checkout",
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
      cartSubtotal,
      cartTax,
      cartTotal,
      submittedAt: new Date().toISOString(),
    };

    try {
      setInquirySubmitting(true);
      // Backend: POST /api/inquiries or similar when ready
      console.info("Catering checkout inquiry:", inquiryPayload);
      setShowCheckoutInquiryModal(false);
      setInquiryForm({ name: "", email: "", phone: "", message: "" });
      setAlertModal({
        open: true,
        message: "Thank you! Your inquiry was sent. We'll contact you shortly.",
      });
    } finally {
      setInquirySubmitting(false);
    }
  };

  return (
    <section className="bg-[#f7f4ef] pt-24 text-[#1f2937] sm:pt-28">
      <div className="w-full px-0 py-8 sm:py-10">
        <div
  className="rounded-2xl bg-cover bg-center p-6 sm:p-11 min-h-[240px] sm:min-h-[320px]"
  style={{
    backgroundImage: `url(${window.innerWidth < 640 ? cateringbanner : cateringbanner2})`,
  }}
>         
          <div className="rounded-xl bg-black/55 p-4 sm:p-6">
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
                    className="w-full rounded border border-white/40 bg-white/10 p-2 text-white placeholder:text-white/70"
                    placeholder={addressLabel}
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
                {orderType === "pickup" ? (
                  <>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-white/90">
                      Pickup Date
                    </p>
                    <input
                      readOnly
                      onClick={() => setShowCalendar((prev) => !prev)}
                      className="w-full cursor-pointer rounded border border-white/40 bg-white/10 p-2 text-white placeholder:text-white/70"
                      placeholder="Pickup Date"
                      value={formattedDate}
                    />
                  </>
                ) : (
                  <>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-white/90">
                      Delivery Date
                    </p>
                    <input
                      readOnly
                      onClick={() => setShowCalendar((prev) => !prev)}
                      className="w-full cursor-pointer rounded border border-white/40 bg-white/10 p-2 text-white placeholder:text-white/70"
                      placeholder="Delivery Date"
                      value={formattedDate}
                    />
                  </>
                )}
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
                    <button
                      onClick={() => {
                        if (orderType === "pickup") setPickupDate(null);
                        else setDeliveryDate(null);
                      }}
                      className="mx-auto mb-1 mt-2 block text-sm font-semibold text-[#DA8700]"
                    >
                      Clear
                    </button>
                  </div>
                )}
              </div>
            </div>
            <p className="mt-4 text-center text-sm text-white/90">
              Explore our guide before placing an order. Vegan/Jain/Allergen
              options available.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="mt-8 font-cinzel text-2xl font-bold text-[#DA8700]">
            Catering By Tray
          </h2>
          <div className="mt-4 flex flex-wrap gap-3 pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-sm ${
                  activeCategory === cat
                    ? "border-[#DA8700] bg-[#DA8700] text-white"
                    : "border-[#DA8700]/30 bg-white text-[#4b5563]"
                }`}
              >
                {cat}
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
                <img
                  src={
                    item.image ||
                    itemImages[item.name] ||
                    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&auto=format&fit=crop"
                  }
                  alt={item.name}
                  className="h-40 w-full object-cover"
                />
                <div className="p-4">
                  <h3 className="font-cinzel text-xl font-bold">{item.name}</h3>
                  <p className="mt-1 text-sm text-[#6b7280]">{item.tag}</p>
                  <div className="mt-3 flex items-center gap-2">
                    <select
                      className="flex-1 rounded border border-[#d1d5db] p-2 text-sm"
                      value={selectedOptionsByItem[item.name] || ""}
                      onChange={(e) => handleOptionChange(item.name, e.target.value)}
                    >
                      <option value="">Select one</option>
                      {servingOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => handleAddItem(item)}
                      disabled={addingItemName === item.name}
                      className="rounded bg-[#DA8700] px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
                    >
                      {addingItemName === item.name ? "ADDING..." : "ADD"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className="rounded-2xl border border-[#e5e7eb] bg-white p-5">
            <h3 className="font-cinzel text-2xl font-bold">Order Summary</h3>
            <p className="mt-2 text-sm text-[#6b7280]">
              Price can change depending on shipping and tax.
            </p>
            {cartItems.length === 0 ? (
              <p className="mt-4 text-[#374151]">No products in the cart.</p>
            ) : (
              <div className="mt-4">
                <div className="max-h-[300px] space-y-4 overflow-auto pr-1">
                  {cartItems.map((cartItem) => (
                    <div key={cartItem.id} className="border-b border-[#f1f5f9] pb-3">
                      <div className="flex gap-3">
                        <img
                          src={cartItem.itemImage}
                          alt={cartItem.itemName}
                          className="h-12 w-14 rounded object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-cinzel text-lg font-semibold leading-5 text-[#111827]">
                              {cartItem.itemName} - {cartItem.selectedOption.split(" - ")[0]}
                            </p>
                            <button
                              onClick={() => removeCartItem(cartItem.id)}
                              className="text-xs text-[#9ca3af] hover:text-[#ef4444]"
                            >
                              Remove
                            </button>
                          </div>
                          <p className="mt-1 text-xs text-[#6b7280]">{cartItem.selectedOption}</p>
                          <div className="mt-2 flex items-center gap-2">
                            <button
                              onClick={() => updateCartQuantity(cartItem.id, -1)}
                              className="h-7 w-7 rounded bg-[#e58f6a] text-white"
                            >
                              -
                            </button>
                            <span className="w-6 text-center font-semibold">
                              {cartItem.quantity}
                            </span>
                            <button
                              onClick={() => updateCartQuantity(cartItem.id, 1)}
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
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>${cartSubtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax:</span>
                    <span>${cartTax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-semibold">
                    <span>Total order:</span>
                    <span>${cartTotal.toFixed(2)} USD</span>
                  </div>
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

      </div>

      {alertModal.open && (
        <div className="fixed inset-0 z-[135] flex items-center justify-center bg-black/45 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-2xl">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#DA8700] text-[#DA8700]">
              !
            </div>
            <p className="font-cinzel text-2xl font-semibold text-[#1f2937]">
              {alertModal.message}
            </p>
            <button
              onClick={() => setAlertModal({ open: false, message: "" })}
              className="mt-6 rounded-lg bg-[#DA8700] px-8 py-2 font-cinzel text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#b96f00]"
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
            aria-labelledby="catering-inquiry-title"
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
              id="catering-inquiry-title"
              className="font-cinzel text-2xl font-bold text-[#DA8700] pr-8"
            >
              Checkout inquiry
            </h2>
            <p className="mt-2 text-sm text-[#6b7280]">
              Tell us how to reach you about this catering order (${cartTotal.toFixed(2)} total).
            </p>
            <form onSubmit={handleInquirySubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="catering-inquiry-name" className="mb-1 block text-sm font-semibold text-[#374151]">
                  Name
                </label>
                <input
                  id="catering-inquiry-name"
                  type="text"
                  autoComplete="name"
                  value={inquiryForm.name}
                  onChange={(e) => handleInquiryFieldChange("name", e.target.value)}
                  className="w-full rounded-lg border border-[#e5e7eb] px-3 py-2 text-[#111827] outline-none ring-[#DA8700] focus:ring-2"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label htmlFor="catering-inquiry-email" className="mb-1 block text-sm font-semibold text-[#374151]">
                  Email
                </label>
                <input
                  id="catering-inquiry-email"
                  type="email"
                  autoComplete="email"
                  value={inquiryForm.email}
                  onChange={(e) => handleInquiryFieldChange("email", e.target.value)}
                  className="w-full rounded-lg border border-[#e5e7eb] px-3 py-2 text-[#111827] outline-none ring-[#DA8700] focus:ring-2"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="catering-inquiry-phone" className="mb-1 block text-sm font-semibold text-[#374151]">
                  Phone
                </label>
                <input
                  id="catering-inquiry-phone"
                  type="tel"
                  autoComplete="tel"
                  value={inquiryForm.phone}
                  onChange={(e) => handleInquiryFieldChange("phone", e.target.value)}
                  className="w-full rounded-lg border border-[#e5e7eb] px-3 py-2 text-[#111827] outline-none ring-[#DA8700] focus:ring-2"
                  placeholder="Your phone number"
                />
              </div>
              <div>
                <label htmlFor="catering-inquiry-message" className="mb-1 block text-sm font-semibold text-[#374151]">
                  Message
                </label>
                <textarea
                  id="catering-inquiry-message"
                  rows={4}
                  value={inquiryForm.message}
                  onChange={(e) => handleInquiryFieldChange("message", e.target.value)}
                  className="w-full resize-y rounded-lg border border-[#e5e7eb] px-3 py-2 text-[#111827] outline-none ring-[#DA8700] focus:ring-2"
                  placeholder="Special requests, event date notes, dietary needs…"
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
