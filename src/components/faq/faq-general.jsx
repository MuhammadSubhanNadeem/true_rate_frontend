"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";

export default function FAQGeneral() {
  const items = [
    { id: "item-1", question: "What does TrueRate do?" },
    { id: "item-2", question: "Who is TrueRate for?" },
    { id: "item-3", question: "What do I get each month?" },
    { id: "item-4", question: "Do you provide implementation help?" },
    { id: "item-5", question: "What if my analysis shows nothing wrong?" },
    { id: "item-6", question: "Which processors do you support?" },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 md:px-6 py-8">
      <h2 className="text-xl md:text-2xl font-bold mb-6 text-black">General</h2>
      <Accordion
        type="single"
        collapsible
        className="border border-border rounded-lg overflow-hidden bg-background px-5"
        defaultValue="item-1"
      >
        {items.map((item, index) => (
          <AccordionItem
            value={item.id}
            key={item.id}
            className={
              index !== items.length - 1
                ? "border-b border-border text-black"
                : "text-black"
            }
          >
            <AccordionTrigger className="cursor-pointer">
              <span>{item.question}</span>
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-balance">
              <p>Answer content goes here</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
// "use client";

// import {
//   CustomAccordion,
//   CustomAccordionItem,
//   CustomAccordionTrigger,
//   CustomAccordionContent,
// } from "./custom-accordion";

// export default function FAQGeneral() {
//   const items = [
//     { id: "item-1", question: "What does TrueRate do?" },
//     { id: "item-2", question: "Who is TrueRate for?" },
//     { id: "item-3", question: "What do I get each month?" },
//     { id: "item-4", question: "Do you provide implementation help?" },
//     { id: "item-5", question: "What if my analysis shows nothing wrong?" },
//     { id: "item-6", question: "Which processors do you support?" },
//   ];

//   return (
//     <div className="w-full max-w-4xl mx-auto px-4 md:px-6 py-8">
//       <h2 className="text-xl md:text-2xl font-bold mb-6 text-black">General</h2>
//       <CustomAccordion
//         type="single"
//         collapsible
//         className="border border-border rounded-lg overflow-hidden bg-background"
//       >
//         {items.map((item, index) => (
//           <CustomAccordionItem
//             key={item.id}
//             value={item.id}
//             className={
//               index !== items.length - 1
//                 ? "border-b border-border text-black"
//                 : "text-black"
//             }
//           >
//             <CustomAccordionTrigger className="text-black">
//               {item.question}
//             </CustomAccordionTrigger>
//             <CustomAccordionContent className="text-gray-700">
//               <p>
//                 Answer content goes heres djkfh sdjfhjks hsdohf kjsdhfkjsdhfkjsd
//                 fkjdshf kjsdh fdshh fdsjf hdsjkf ds ldsfk lsdfk oweif jldkfj
//                 oisejf lskjdf lksoifdklsjf osiej flksjdflkjs oiejfl ksdflk
//                 djsfls iejflkdsjflesi skdjf lksdflksdjlfkdsfljdlkf dlskfjklsdfl
//                 kdsklf jslkdfjl ksdjflsdkf j;dlkjf la;ksfj ;lkdsjf lkdjf lkdjslf
//                 kjdslkf jdlksfj ol;iejfl kdsjoiejflsdkfjiofls ief jlksdf
//                 osiejflsi fjlikf{" "}
//               </p>
//             </CustomAccordionContent>
//           </CustomAccordionItem>
//         ))}
//       </CustomAccordion>
//     </div>
//   );
// }
