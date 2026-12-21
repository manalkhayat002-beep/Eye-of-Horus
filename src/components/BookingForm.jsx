import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import axios from 'axios' 
const PRICES = {
  "Pyramids of Giza": { carOnly: 45, guideEnglish: 85, guideOther: 95, allEnglish: 105, allOther: 115 },
  "Egyptian Museum": { carOnly: 45, guideEnglish: 85, guideOther: 95, allEnglish: 125, allOther: 135 },
  "Pyramids + Museum": { carOnly: 65, guideEnglish: 105, guideOther: 115, allEnglish: 145, allOther: 155 },
  "Red Sea Snorkeling": { carOnly: 55, guideEnglish: 85, guideOther: 95, allEnglish: 95, allOther: 105 },
}

const schema = Yup.object({
  name: Yup.string().required('Name is required'),
  phone: Yup.string().required('Phone is required'),
  tour: Yup.string().required('Choose a tour'),
  package: Yup.string().required('Choose a package'),
  language: Yup.string().required('Choose language'),
  guests: Yup.number().min(1, 'At least 1 guest').required('Required'),
  date: Yup.date().min(new Date(), 'Date cannot be in the past').required('Date is required'),
})

function getPrice(tour, pkg, lang) {
  if (!tour || !pkg || !lang) return 0
  const p = PRICES[tour]
  if (pkg === 'carOnly') return p.carOnly
  if (pkg === 'guide') return lang === 'English' ? p.guideEnglish : p.guideOther
  if (pkg === 'allInclusive') return lang === 'English' ? p.allEnglish : p.allOther
  return 0
}

const inputClass = "w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
const labelClass = "block text-sm font-bold text-emerald-brand mb-1"

export default function BookingForm() {
  return (
    <section id="booking" className="max-w-2xl mx-auto px-5 py-10">
      <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8">
        <h3 className="font-display text-emerald-brand text-2xl font-bold mb-1 text-center">Book Your Tour</h3>
        <p className="text-center text-sm text-muted mb-6">Best price guarantee • Free cancellation</p>
        <Formik
          initialValues={{ name: '', phone: '', tour: 'Pyramids of Giza', package: 'allInclusive', language: 'English', guests: 2, date: '' }}
          validationSchema={schema}
          onSubmit={async (values) => {
            const perPerson = getPrice(values.tour, values.package, values.language)
            const total = perPerson * values.guests
            try {
              await axios.post(`${import.meta.env.VITE_API_URL}/bookings`, { ...values, perPerson, total })
              alert(`Booking sent! Total: $${total}`)
            } catch {
              alert(`Form is valid! Total: $${total} - Backend not connected yet`)
            }
          }}
        >
          {({ values }) => {
            const perPerson = getPrice(values.tour, values.package, values.language)
            const total = perPerson * values.guests
            return (
              <Form className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Your Name</label>
                  <Field name="name" placeholder="Your Name" className={inputClass} />
                  <ErrorMessage name="name" component="div" className="text-red-500 text-xs mt-1" />
                </div>

                <div>
                  <label className={labelClass}>WhatsApp Number</label>
                  <Field name="phone" placeholder="WhatsApp Number" className={inputClass} />
                  <ErrorMessage name="phone" component="div" className="text-red-500 text-xs mt-1" />
                </div>

                <div>
                  <label className={labelClass}>Choose Tour</label>
                  <Field as="select" name="tour" className={inputClass}>
                    <option value="Pyramids of Giza">Pyramids of Giza</option>
                    <option value="Egyptian Museum">Egyptian Museum</option>
                    <option value="Pyramids + Museum">Pyramids + Museum</option>
                    <option value="Red Sea Snorkeling">Red Sea Snorkeling</option>
                  </Field>
                </div>

                <div>
                  <label className={labelClass}>Choose Package</label>
                  <Field as="select" name="package" className={inputClass}>
                    <option value="carOnly">Car Only</option>
                    <option value="guide">Car + Guide</option>
                    <option value="allInclusive">All Inclusive - Includes Tickets</option>
                  </Field>
                </div>

                <div>
                  <label className={labelClass}>Guide Language</label>
                  <Field as="select" name="language" className={inputClass}>
                    <option value="English">English</option>
                    <option value="Other">Other Language</option>
                  </Field>
                </div>

                <div>
                  <label className={labelClass}>Choose Date</label>
                  <Field name="date" type="date" className={inputClass} />
                  <ErrorMessage name="date" component="div" className="text-red-500 text-xs mt-1" />
                </div>

                <div className="md:col-span-2">
                  <label className={labelClass}>Guests</label>
                  <Field name="guests" type="number" className={inputClass} />
                  <ErrorMessage name="guests" component="div" className="text-red-500 text-xs mt-1" />
                </div>

                <div className="md:col-span-2 bg-emerald-brand text-white p-4 rounded-2xl text-center">
                  <div className="text-sm text-white/80">${perPerson} / person x {values.guests} guests</div>
                  <div className="text-2xl font-bold">Total: ${total}</div>
                  <div className="text-xs text-white/70">Includes Tickets • Guide • Car</div>
                </div>

                <button type="submit" className="md:col-span-2 bg-gold text-emerald-brand font-bold py-3.5 rounded-full hover:opacity-90">Confirm Booking</button>
              </Form>
            )
          }}
        </Formik>
      </div>
    </section>
  )
}