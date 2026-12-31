import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { tours } from "../data/tours";

const MY_WHATSAPP = "201027120027";

const packageNames = {
  "transfer-only": "Private Transfer Only (Car & Driver)",
  "guided-tour": "Guided Private Tour (Car, Driver & Licensed Guide)",
  "all-inclusive": "All-Inclusive Tour (Car, Driver, Guide & Entrance Tickets)",
};

const packageExtras = {
  "transfer-only": 0,
  "guided-tour": 70,
  "all-inclusive": 120,
};

function calculatePrice(tourTitle, pkg, guests) {
  const tour = tours.find((t) => t.title === tourTitle);
  const perPerson = tour ? tour.price : 0;
  const guestsCount = Number(guests) || 1;

  const tourSubtotal = perPerson * guestsCount;
  const discountRate = guestsCount === 2 ? 0.3 : guestsCount >= 3 ? 0.35 : 0;
  const discount = tourSubtotal * discountRate;
  const packageExtra = packageExtras[pkg] || 0;
  const total = Math.round(tourSubtotal - discount + packageExtra);

  return {
    perPerson,
    guestsCount,
    tourSubtotal,
    discountRate,
    discount: Math.round(discount),
    packageExtra,
    total,
  };
}

const today = new Date();
today.setHours(0, 0, 0, 0);

const schema = Yup.object({
  name: Yup.string().required("Name is required"),
  phone: Yup.string().required("Phone is required"),
  tour: Yup.string().required("Choose a tour"),
  package: Yup.string().required("Choose a package"),
  language: Yup.string().required("Choose language"),
  guests: Yup.number()
    .min(1, "At least 1 guest")
    .max(3, "Maximum 3 guests")
    .required("Required"),
  date: Yup.date()
    .min(today, "Date cannot be in the past")
    .required("Date is required"),
});

const inputClass =
  "w-full border border-sand/30 rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:border-emerald-brand focus:ring-1 focus:ring-emerald-brand";
const labelClass = "block text-sm font-bold text-emerald-brand mb-1";

export default function BookingForm() {
  return (
    <section id="booking" className="max-w-2xl mx-auto px-5 py-10">
      <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8">
        <h3 className="font-display text-emerald-brand text-2xl font-bold mb-1 text-center">
          Book Your Tour
        </h3>
        <p className="text-center text-sm text-gray-500 mb-6">
          Best price guarantee • Free cancellation
        </p>
        <Formik
          initialValues={{
            name: "",
            phone: "",
            tour: tours[0]?.title || "",
            package: "guided-tour",
            language: "English",
            guests: 2,
            date: "",
          }}
          validationSchema={schema}
          onSubmit={(values, { setSubmitting, resetForm }) => {
            const price = calculatePrice(
              values.tour,
              values.package,
              values.guests,
            );
            const msg = `New Booking Request:\n\nTour: ${values.tour}\nPackage: ${packageNames[values.package] || values.package}\nLanguage: ${values.language}\nDate: ${values.date}\nGuests: ${price.guestsCount}\nName: ${values.name}\nClient WhatsApp: ${values.phone}\nSubtotal: $${price.tourSubtotal}\nDiscount: -$${price.discount} (${price.discountRate * 100}%)\nPackage Extra: $${price.packageExtra}\nTotal: $${price.total}`;
            window.open(
              `https://wa.me/${MY_WHATSAPP}?text=${encodeURIComponent(msg)}`,
              "_blank",
            );
            setSubmitting(false);
            resetForm();
          }}
        >
          {({ values, isSubmitting }) => {
            const price = calculatePrice(
              values.tour,
              values.package,
              values.guests,
            );
            return (
              <Form className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Your Name</label>
                  <Field
                    name="name"
                    placeholder="Your Name"
                    className={inputClass}
                  />
                  <ErrorMessage
                    name="name"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>
                <div>
                  <label className={labelClass}>Your WhatsApp Number</label>
                  <Field
                    name="phone"
                    placeholder="+20 100 123 4567"
                    className={inputClass}
                  />
                  <p className="text-xs text-gray-400 mt-1">
                    Please include your country code, e.g. +20 for Egypt
                  </p>
                  <ErrorMessage
                    name="phone"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>
                <div>
                  <label className={labelClass}>Choose Tour</label>
                  <Field as="select" name="tour" className={inputClass}>
                    {tours.map((t) => (
                      <option key={t.id} value={t.title}>
                        {t.title} - ${t.price}
                      </option>
                    ))}
                  </Field>
                  <ErrorMessage
                    name="tour"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>
                <div>
                  <label className={labelClass}>Choose Package</label>
                  <Field as="select" name="package" className={inputClass}>
                    <option value="">Choose Your Package</option>
                    <option value="transfer-only">
                      Private Transfer Only (Car & Driver)
                    </option>
                    <option value="guided-tour">
                      Guided Private Tour (Car, Driver & Licensed Guide) ⭐ Most
                      Popular
                    </option>
                    <option value="all-inclusive">
                      All-Inclusive Tour (Car, Driver, Guide & Entrance Tickets)
                    </option>
                  </Field>
                  <ErrorMessage
                    name="package"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>
                <div>
                  <label className={labelClass}>Guide Language</label>
                  <Field as="select" name="language" className={inputClass}>
                    <option value="English">English</option>
                    <option value="Arabic">Arabic</option>
                    <option value="Spanish">Spanish</option>
                    <option value="French">French</option>
                    <option value="German">German</option>
                    <option value="Italian">Italian</option>
                    <option value="Portuguese">Portuguese</option>
                    <option value="Russian">Russian</option>
                    <option value="Chinese">Chinese</option>
                    <option value="Japanese">Japanese</option>
                    <option value="Other">Other Language</option>
                  </Field>
                  <ErrorMessage
                    name="language"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>
                <div>
                  <label className={labelClass}>Choose Date</label>
                  <Field
                    name="date"
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                    className={inputClass}
                  />
                  <ErrorMessage
                    name="date"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className={labelClass}>Guests</label>
                  <Field as="select" name="guests" className={inputClass}>
                    <option value={1}>1 Guest</option>
                    <option value={2}>2 Guests</option>
                    <option value={3}>3 Guests (max per car)</option>
                  </Field>
                  <ErrorMessage
                    name="guests"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>
                <div className="md:col-span-2 bg-emerald-brand text-white p-4 rounded-2xl text-center">
                  <div className="text-sm text-white/80">
                    ${price.perPerson} / person x {price.guestsCount} guests = $
                    {price.tourSubtotal}
                  </div>
                  {price.discount > 0 && (
                    <div className="text-sm font-semibold text-red-400">
                      You save ${price.discount} ({price.discountRate * 100}%
                      OFF for {price.guestsCount} guests)
                    </div>
                  )}
                  {price.packageExtra > 0 && (
                    <div className="text-sm text-white/80">
                      Package extra: +${price.packageExtra}
                    </div>
                  )}
                  <div className="text-2xl font-bold">
                    Total: ${price.total}
                  </div>
                  <div className="text-xs text-white/70">
                    {values.package === "transfer-only" &&
                      "Includes Car • Driver"}
                    {values.package === "guided-tour" &&
                      "Includes Car • Driver • Licensed Guide"}
                    {values.package === "all-inclusive" &&
                      "Includes Car • Driver • Guide • Entrance Tickets"}
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="md:col-span-2 bg-emerald-brand text-white font-bold py-3.5 rounded-full hover:bg-sand transition disabled:opacity-50"
                >
                  {isSubmitting ? "Sending..." : "Confirm Booking →"}
                </button>
              </Form>
            );
          }}
        </Formik>
      </div>
    </section>
  );
}
