    async function submitContactForm(formData: FormData) {
    "use server";

    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    console.log("Contact form submitted:");
    console.log({
        name,
        email,
        subject,
        message,
    });
}

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-gray-100 px-4 py-12">

            <div className="mx-auto max-w-xl rounded-xl bg-white p-8 shadow-md">

                <h1 className="mb-2 text-3xl font-bold text-gray-900">Contact Us</h1>
                <p className="mb-8 text-gray-600">Fill in the form below and send us your message.</p>

                <form action={submitContactForm} className="space-y-5">

                    <div>
                        <label htmlFor="name" className="mb-2 block font-medium text-gray-700">Full Name</label>
                        <input id="name" name="name" type="text" required placeholder="Enter your full name" className="w-full rounded-lg border border-gray-300 px-4 py-3 text-black outline-none focus:border-blue-500" />
                    </div>

                    <div>
                        <label htmlFor="email" className="mb-2 block font-medium text-gray-700">Email</label>
                        <input id="email" name="email" type="email" required placeholder="Enter your email" className="w-full rounded-lg border border-gray-300 px-4 py-3 text-black outline-none focus:border-blue-500"/>
                    </div>

                    <div>
                        <label htmlFor="subject" className="mb-2 block font-medium text-gray-700" >Subject</label>
                        <input id="subject" name="subject" type="text" required placeholder="Enter the subject" className="w-full rounded-lg border border-gray-300 px-4 py-3 text-black outline-none focus:border-blue-500"/>
                    </div>

                    <div>
                        <label htmlFor="message" className="mb-2 block font-medium text-gray-700">Message</label>
                        <textarea id="message" name="message" required rows={5} placeholder="Write your message" className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 text-black outline-none focus:border-blue-500"/>
                    </div>

                    <button type="submit" className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700">Send Message</button>

                </form>

            </div>

        </main>
    );
}