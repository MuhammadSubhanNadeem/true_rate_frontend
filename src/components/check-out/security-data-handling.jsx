import Image from "next/image";

const SecurityDataHandling = () => {
  const securityItems = [
    {
      icon: "/true_rate_assets/Assets/encryption.png",
      title: "Encryption",
      description:
        "End-to-end encryption for all data transmission and storage",
    },
    {
      icon: "/true_rate_assets/Assets/retention.png",
      title: "Retention Policy",
      description:
        "Data retained for 90 days, then securely deleted per your request",
    },
    {
      icon: "/true_rate_assets/Assets/limits.png",
      title: "Data Limits",
      description:
        "Process up to 1008 per analysis, enterprise options available",
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto pb-12 md:pb-16">
      {/* Security & Data Handling Section */}
      <div className="border bg-red-50 rounded-md p-6 md:p-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <svg className="w-6 h-6 fill-accent" viewBox="0 0 16 16">
            <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
            <path d="M5.255 5.786a.237.237 0 0 0 .241.247h.825c.138 0 .248-.113.266-.25.09-.656.54-1.134 1.342-1.134.686 0 1.314.343 1.314 1.168 0 .635-.374.927-.965 1.371-.673.489-1.206 1.06-1.168 1.987l.003.217a.25.25 0 0 0 .25.246h.811a.25.25 0 0 0 .25-.25v-.105c0-.718.273-.927 1.01-1.486.609-.463 1.244-.977 1.244-2.056 0-1.511-1.276-2.241-2.673-2.241-1.267 0-2.655.59-2.75 2.286m1.557 5.763c0 .533.425.927 1.01.927.609 0 1.028-.394 1.028-.927 0-.552-.42-.94-1.029-.94-.584 0-1.009.388-1.009.94" />
          </svg>
          <h2 className="text-xl md:text-2xl font-bold text-black">
            Security & Data Handling
          </h2>
        </div>

        {/* Items Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {securityItems.map((item, index) => (
            <div key={index} className="text-center">
              {/* Icon */}
              <Image
                src={item.icon}
                alt={item.title}
                width={18}
                height={18}
                className="mx-auto"
              />

              {/* Title */}
              <h3 className="font-bold mb-2 text-gray-900">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-700">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SecurityDataHandling;
