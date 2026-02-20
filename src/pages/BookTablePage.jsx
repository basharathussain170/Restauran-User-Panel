import { useState } from "react";

export default function BookTablePage() {

  const [openPeopleModal, setOpenPeopleModal] = useState(false);
  const [people, setPeople] = useState("");

  return (
    <>
      {/* ===== MAIN SECTION ===== */}
      <section className="max-w-6xl mx-auto px-4 md:px-8 py-14">

        {/* TITLE */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl tracking-widest font-medium border-y inline-block py-2">
            BOOK A TABLE
          </h1>
        </div>

        {/* CARD */}
        <div className="border border-orange-400 rounded-2xl p-6 md:p-10 bg-neutral-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

            {/* ===== LEFT IMAGE (HIDDEN ON MOBILE) ===== */}
            <div className="hidden md:block">
              <img
                src="/images/reservation.jpg"
                alt="reservation"
                className="w-full h-full object-cover rounded-md"
              />
            </div>

            {/* ===== RIGHT FORM ===== */}
            <div>
              <h2 className="text-2xl md:text-3xl tracking-wide mb-6 text-center md:text-left">
                MAKE A RESERVATION
              </h2>

              <form className="space-y-4">

                {/* DATE */}
                <div>
                  <label className="block mb-1 text-sm">Date to come</label>
                  <input
                    type="date"
                    className="w-full bg-gray-200 rounded-lg px-4 py-3 outline-none"
                  />
                </div>

                {/* TIME */}
                <div>
                  <label className="block mb-1 text-sm">Time to come</label>
                  <input
                    type="time"
                    className="w-full bg-gray-200 rounded-lg px-4 py-3 outline-none"
                  />
                </div>

                {/* PEOPLE */}
                <div>
                  <label className="block mb-1 text-sm">
                    Number of person
                  </label>

                  <input
                    readOnly
                    value={people ? `${people} PEOPLE` : ""}
                    onClick={() => setOpenPeopleModal(true)}
                    placeholder="How many person will attend"
                    className="w-full bg-gray-200 rounded-lg px-4 py-3 outline-none cursor-pointer"
                  />
                </div>

                {/* NOTES */}
                <div>
                  <label className="block mb-1 text-sm">Notes</label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Please provide 2 baby chair"
                    className="w-full bg-gray-200 rounded-lg px-4 py-3 outline-none"
                  />
                </div>

                {/* BUTTON */}
                <button
                  type="button"
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-xl mt-4 transition"
                >
                  CHECK AVAILABILITY
                </button>

              </form>
            </div>

          </div>
        </div>
      </section>

      {/* ===== PEOPLE MODAL ===== */}
      {openPeopleModal && (
        <PeopleModal
          setOpen={setOpenPeopleModal}
          setPeople={setPeople}
        />
      )}
    </>
  );
}


/* =====================================
   PEOPLE MODAL COMPONENT
===================================== */

function PeopleModal({ setOpen, setPeople }) {

  const peopleList = Array.from({ length: 20 }, (_, i) => i + 1);

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white rounded-3xl p-8 w-[90%] max-w-[420px] shadow-xl">

        <h2 className="text-center text-lg tracking-wide mb-6">
          NUMBER OF PEOPLE
        </h2>

        {/* GRID */}
        <div className="grid grid-cols-4 gap-3">
          {peopleList.map((num) => (
            <button
              key={num}
              onClick={() => setPeople(num)}
              className="bg-gray-200 hover:bg-orange-200 rounded-lg py-2 text-sm"
            >
              {num} PEOPLE
            </button>
          ))}
        </div>

        {/* FOOTER */}
        <div className="flex justify-between mt-8">
          <button
            onClick={() => setOpen(false)}
            className="px-5 py-2 bg-gray-200 rounded-lg"
          >
            CANCEL
          </button>

          <button
            onClick={() => setOpen(false)}
            className="px-5 py-2 bg-orange-600 text-white rounded-lg"
          >
            SUBMIT
          </button>
        </div>

      </div>
    </div>
  );
}
