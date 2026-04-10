import React, { useState, useEffect, useRef } from "react";
import { FiEdit2, FiUser, FiMail, FiCamera } from "react-icons/fi";
import { MdTableRestaurant } from "react-icons/md";
import { getProfile, updateProfile } from "../api/user";

const BASE_URL =
  import.meta.env.VITE_S3_BASE_URL || "https://s3.thedoctorx.cloud/healthyfam";

function MyProfile() {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
  });
  const [previewImage, setPreviewImage] = useState(null); // local preview
  const [imageFile, setImageFile] = useState(null); // actual file to upload
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getProfile();
        setUser(res?.data?.data);
        setOrders(res?.data?.orders || []);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  // Open modal — prefill form with current user data
  const handleEditOpen = () => {
    setEditForm({
      name: user?.name || "",
      email: user?.email || "",
      phone_number: user?.phone_number || "",
    });
    setPreviewImage(null);
    setImageFile(null);
    setErrorMsg("");
    setShowModal(true);
  };

  const handleEditClose = () => {
    setShowModal(false);
    setPreviewImage(null);
    setImageFile(null);
    setErrorMsg("");
  };

  // Image select — show preview instantly
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Compress image before upload
    const canvas = document.createElement("canvas");
    const img = new Image();
    img.onload = () => {
      const MAX = 800;
      let w = img.width,
        h = img.height;
      if (w > MAX) {
        h = (h * MAX) / w;
        w = MAX;
      }
      canvas.width = w;
      canvas.height = h;
      canvas.getContext("2d").drawImage(img, 0, 0, w, h);
      canvas.toBlob(
        (blob) => {
          const compressed = new File([blob], file.name, {
            type: "image/jpeg",
          });
          setImageFile(compressed);
          setPreviewImage(URL.createObjectURL(compressed));
        },
        "image/jpeg",
        0.7,
      ); // 70% quality
    };
    img.src = URL.createObjectURL(file);
  };

  // Save — call updateProfile API
  const handleSave = async () => {
    if (!editForm.name || !editForm.email) {
      setErrorMsg("All fields are required");
      return;
    }
    try {
      setSaving(true);
      const formData = new FormData();
      formData.append("name", editForm.name);
      formData.append("email", editForm.email);
      if (imageFile) formData.append("file", imageFile);

      const res = await updateProfile(formData);
      setUser((prev) => ({
        ...prev,
        ...(res?.data?.data || { name: editForm.name, email: editForm.email }),
      }));
      setShowModal(false);
    } catch (err) {
      setErrorMsg(err?.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  // Current avatar src
  const avatarSrc = previewImage
    ? previewImage
    : user?.profile_image
      ? `${BASE_URL}/${user.profile_image}`
      : "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=200&h=200&fit=crop";

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#DA8700] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-white pt-10 pb-16 px-4 sm:px-6 lg:px-12">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* ── Manage Profile heading ── */}
        <h1 className="font-cinzel text-2xl sm:text-3xl font-semibold text-gray-900 tracking-wide">
          Manage Profile
        </h1>

        {/* ── Profile Card ── */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 items-center sm:items-start">
            {/* Avatar + Edit Button */}
            <div className="flex flex-col items-center gap-4 shrink-0">
              <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden border-4 border-[#DA8700]/30">
                <img
                  src={avatarSrc}
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <button
                onClick={handleEditOpen}
                className="bg-[#DA8700] hover:bg-[#c07800] transition text-white font-cinzel font-semibold text-sm px-2 py-2 rounded-lg tracking-wide uppercase"
              >
                <FiEdit2 className="inline mr-1 mb-[2px]" size={14} />
                Edit Profile
              </button>
            </div>

            {/* Fields */}
            <div className="flex-1 w-full space-y-4">
              <div>
                <label className="font-cinzel text-xs sm:text-sm text-black tracking-wide uppercase block mb-1 font-bold">
                  <FiUser className="inline mr-1 mb-[2px]" size={15} />
                  Full Name
                </label>
                <div className="bg-gray-100 rounded-lg px-4 py-3 text-gray-800 font-semibold text-sm sm:text-base">
                  {user?.name}
                </div>
              </div>
              <div>
                <label className="font-cinzel text-xs sm:text-sm text-black tracking-wide uppercase block mb-1 font-bold">
                  <FiMail className="inline mr-1 mb-[2px]" size={15} />
                  Email Address
                </label>
                <div className="bg-gray-100 rounded-lg px-4 py-3 text-gray-800 font-semibold text-sm sm:text-base break-words">
                  {user?.email}
                </div>
              </div>
              <div>
                <label className="font-cinzel text-xs text-gray-500 tracking-widest uppercase block mb-1">
                  Contact Number
                </label>
                <div className="w-full bg-gray-100 rounded-lg px-4 py-3 text-gray-800 font-semibold text-sm">
                  {user?.phone_number}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Your Orders ── */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 sm:p-8">
          <h2 className="font-cinzel text-xl sm:text-2xl font-bold text-gray-900 mb-1">
            Your Orders
          </h2>
          <div className="border-b-2 border-[#DA8700] mb-6" />

          {orders.length === 0 ? (
            <p className="text-center text-gray-400 font-cinzel py-10">
              No orders found.
            </p>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="border border-gray-200 rounded-xl p-4 sm:p-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <h3 className="font-cinzel font-bold text-base sm:text-lg text-gray-900">
                      Table Number: {order.tableNumber}
                    </h3>
                    <span className="self-start sm:self-auto bg-red-100 text-black font-cinzel font-semibold text-sm px-4 py-2.5 rounded-xl flex items-center gap-1 whitespace-nowrap">
                      <MdTableRestaurant size={15} />
                      {order.type}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600 space-y-[2px] font-cinzel mb-3">
                    <p>
                      Customer:{" "}
                      <span className="font-bold text-gray-800 uppercase">
                        {order.customer}
                      </span>
                    </p>
                    <p>
                      Customer email:{" "}
                      <span className="font-bold text-gray-800 uppercase">
                        {order.email}
                      </span>
                    </p>
                    <p>
                      Reservation Date:{" "}
                      <span className="font-bold text-gray-800 uppercase">
                        {order.date}
                      </span>
                    </p>
                  </div>
                  <hr className="border-gray-200 mb-3" />
                  <div className="flex justify-between items-center text-xs sm:text-sm font-cinzel font-semibold text-gray-700 pb-2 border-b border-gray-100">
                    <span>Guests:</span>
                    <span>{order.guests}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs sm:text-sm font-cinzel font-semibold text-gray-700 pt-2">
                    <span>Special Request:</span>
                    <span className="uppercase text-gray-500">
                      {order.specialRequest || ""}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Edit Profile Modal ── */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 sm:p-8">
            {/* Modal Title */}
            <h2 className="font-cinzel text-xl sm:text-2xl font-bold text-gray-900 text-center mb-6 tracking-wide">
              Edit Profile
            </h2>

            {/* Avatar with camera icon */}
            <div className="flex justify-center mb-6">
              <div className="relative w-24 h-24">
                <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-[#DA8700]/30">
                  <img
                    src={
                      previewImage
                        ? previewImage
                        : user?.profile_image
                          ? `${BASE_URL}/${user.profile_image}`
                          : "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=200&h=200&fit=crop"
                    }
                    alt="avatar"
                    className="w-full h-full object-cover"
                    onClick={() => fileInputRef.current.click()}
                  />
                </div>
                {/* Camera button */}
                <button
                  onClick={() => fileInputRef.current.click()}
                  className="absolute -bottom-2 -right-2 bg-[#DA8700] hover:bg-[#c07800] text-white rounded-full p-1.5 shadow-md transition"
                >
                  <FiCamera size={14} />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageChange}
                />
              </div>
            </div>

            {/* Form fields */}
            <div className="space-y-4">
              <div>
                <label className="font-cinzel text-xs text-black tracking-widest uppercase block mb-1 font-bold">
                  Full Name
                </label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) =>
                    setEditForm({ ...editForm, name: e.target.value })
                  }
                  className="w-full bg-gray-100 rounded-lg px-4 py-3 text-gray-800 font-semibold text-sm outline-none focus:ring-2 focus:ring-[#DA8700]/40"
                />
              </div>
              <div>
                <label className="font-cinzel text-xs text-black tracking-widest uppercase block mb-1 font-bold">
                  Email Address
                </label>
                <input
                  type="email"
                  value={editForm.email}
                  onChange={(e) =>
                    setEditForm({ ...editForm, email: e.target.value })
                  }
                  className="w-full bg-gray-100 rounded-lg px-4 py-3 text-gray-800 font-semibold text-sm outline-none focus:ring-2 focus:ring-[#DA8700]/40"
                />
              </div>
              <div>
                <label className="font-cinzel text-xs text-black tracking-widest uppercase block mb-1 font-bold">
                  Contact Number
                </label>
                <div className="w-full bg-gray-200 rounded-lg px-4 py-3 text-gray-500 font-semibold text-sm">
                  {editForm.phone_number}
                </div>
              </div>

              {/* Error */}
              {errorMsg && (
                <p className="text-red-500 text-xs font-cinzel text-center">
                  {errorMsg}
                </p>
              )}

              {/* Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleEditClose}
                  className="flex-1 bg-red-100 hover:bg-red-200 transition text-gray-700 font-cinzel font-semibold text-sm py-3 rounded-lg tracking-wide uppercase"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="flex-1 bg-[#DA8700] hover:bg-[#c07800] transition text-white font-cinzel font-semibold text-sm py-3 rounded-lg tracking-wide uppercase disabled:opacity-60"
                >
                  {saving ? "Saving..." : "Save"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyProfile;
