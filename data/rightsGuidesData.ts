import { RightsGuide } from '../types';
import { ShieldCheckIcon, ShoppingBagIcon, BriefcaseIcon, HomeIcon, UserGroupIcon, InformationCircleIcon } from '../components/icons/Icons';

export const rightsGuidesData: RightsGuide[] = [
  {
    id: 'fundamental-rights',
    title: 'Fundamental Rights',
    icon: ShieldCheckIcon,
    description: 'The basic human rights of all citizens, defined in Part III of the Constitution.',
    content: [
      {
        heading: 'What are Fundamental Rights?',
        text: `Fundamental Rights are the basic human rights guaranteed by the Constitution of India to all its citizens. They are applied without discrimination on the basis of race, religion, gender, etc. Significantly, Fundamental Rights are enforceable by the courts, subject to certain conditions.`,
      },
      {
        heading: 'Key Fundamental Rights (Articles 14-32)',
        text: `
- **Right to Equality (Article 14-18):** Ensures equality before the law and prohibits discrimination on grounds of religion, race, caste, sex, or place of birth. It also includes equality of opportunity in public employment.

- **Right to Freedom (Article 19-22):** Guarantees six fundamental freedoms: speech and expression, assembly, association, movement, residence, and profession. It also includes protection in respect of conviction for offenses and protection of life and personal liberty.

- **Right against Exploitation (Article 23-24):** Prohibits all forms of forced labor, child labor, and trafficking of human beings.

- **Right to Freedom of Religion (Article 25-28):** Guarantees freedom of conscience and the right to profess, practice, and propagate religion freely.

- **Cultural and Educational Rights (Article 29-30):** Protects the rights of religious, cultural, and linguistic minorities by enabling them to conserve their heritage and establish and administer their own educational institutions.

- **Right to Constitutional Remedies (Article 32):** Guarantees the right to move the Supreme Court for the enforcement of Fundamental Rights. Dr. B.R. Ambedkar called this the "heart and soul" of the Constitution.`,
      },
      {
        heading: 'Writs and Article 32',
        text: `The right to Constitutional Remedies allows citizens to move the Supreme Court to enforce their Fundamental Rights. The court can issue 'writs' to do so:
- **Habeas Corpus:** To produce a person who has been detained, whether in prison or in private custody, before a court and to release them if such detention is found illegal.
- **Mandamus:** An order from a superior court to any government, court, corporation, or public authority to do a specific act which that body is obliged under law to do.
- **Prohibition:** Issued by a higher court to a lower court to prevent the latter from exceeding its jurisdiction.
- **Certiorari:** Issued by a higher court to a lower court or tribunal to transfer a case pending with the latter to itself or to quash the order of the latter in a case.
- **Quo Warranto:** A writ requiring a person to show by what authority they hold a public office.`
      },
      {
        heading: 'What about the Right to Property?',
        text: `Originally, the Right to Property was a Fundamental Right. However, the 44th Amendment Act of 1978 removed it from the list of Fundamental Rights and made it a constitutional right under Article 300-A. This means the right to property is no longer a part of the basic structure of the constitution, and the state can acquire a person's property for public use by paying compensation.`
      },
    ],
  },
  {
    id: 'consumer-rights',
    title: 'Consumer Rights',
    icon: ShoppingBagIcon,
    description: 'Understand your rights as a consumer when purchasing goods or services.',
    content: [
      {
        heading: 'What are Consumer Rights?',
        text: `Consumer rights are designed to protect consumers against unfair trade practices and substandard goods or services. The Consumer Protection Act, 2019, provides a framework for safeguarding these rights.`,
      },
      {
        heading: 'Key Consumer Rights',
        text: `
- **Right to Safety:** The right to be protected against the marketing of goods and services which are hazardous to life and property.

- **Right to be Informed:** The right to be informed about the quality, quantity, potency, purity, standard, and price of goods or services.

- **Right to Choose:** The right to be assured, wherever possible, access to a variety of goods and services at competitive prices.

- **Right to be Heard:** The right to be heard and to be assured that consumer's interests will receive due consideration at appropriate forums.

- **Right to Seek Redressal:** The right to seek redressal against unfair trade practices or restrictive trade practices or unscrupulous exploitation of consumers.

- **Right to Consumer Education:** The right to acquire the knowledge and skill to be an informed consumer.`,
      },
      {
        heading: 'Consumer Dispute Redressal Commissions',
        text: `If your rights are violated, you can file a complaint with the appropriate commission based on the value of the goods or services:
- **District Commission:** For claims up to ₹50 lakh.
- **State Commission:** For claims between ₹50 lakh and ₹2 crore.
- **National Commission:** For claims exceeding ₹2 crore.
Complaints can be filed in person, by post, or online through the E-Daakhil portal.`,
      },
    ],
  },
  {
    id: 'employee-rights',
    title: 'Employee Rights',
    icon: BriefcaseIcon,
    description: 'Know the fundamental rights and protections available to you in the workplace.',
    content: [
      {
        heading: 'What are Employee Rights?',
        text: `In India, employee rights are protected by a variety of labor laws. These laws govern aspects like working hours, wages, workplace safety, and dispute resolution.`,
      },
      {
        heading: 'Key Employee Rights',
        text: `
- **Equal Pay for Equal Work:** The Equal Remuneration Act, 1976, mandates equal pay for men and women for the same or similar work.

- **Maternity Benefits:** The Maternity Benefit Act, 2017, provides for 26 weeks of paid maternity leave for women employees.

- **Protection from Sexual Harassment:** The Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013, provides protection to women from sexual harassment at their place of work.

- **Minimum Wages:** The Minimum Wages Act, 1948, sets the minimum wages for certain scheduled employments.

- **Safe Working Environment:** The Factories Act, 1948, and other similar acts mandate that employers provide a safe and healthy working environment.`,
      },
      {
        heading: 'Social Security & Termination',
        text: `
- **Provident Fund (PF):** The Employees' Provident Funds and Miscellaneous Provisions Act, 1952, provides a retirement benefit for employees. Both the employee and employer contribute to the fund.

- **Gratuity:** The Payment of Gratuity Act, 1972, provides for a lump sum payment to an employee who has completed at least five years of continuous service with an organization.

- **Termination and Retrenchment:** The Industrial Disputes Act, 1947, lays down the procedures and conditions for the termination or retrenchment of workmen, including the requirement of giving notice and paying compensation.`,
      }
    ],
  },
  {
    id: 'tenant-rights',
    title: 'Tenant Rights',
    icon: HomeIcon,
    description: 'Learn about the rights and responsibilities of tenants in India.',
    content: [
      {
        heading: 'The Importance of a Rent Agreement',
        text: `A written and registered rent agreement is the most crucial document for a tenant. It should clearly state the rent amount, tenure of the lease, maintenance charges, and conditions for termination. This protects both the tenant and the landlord.`,
      },
      {
        heading: 'Key Tenant Rights',
        text: `
- **Right to a Habitable Property:** The landlord is responsible for major repairs and ensuring the property is in a livable condition (e.g., has access to water and electricity).

- **Right to Privacy:** The landlord cannot enter the rented premises at any time without prior notice or permission from the tenant, except in emergencies.

- **Unfair Eviction:** A landlord cannot evict a tenant without a valid reason as prescribed under the state's rent control act and must serve a proper notice period.

- **Security Deposit:** The landlord must refund the security deposit at the end of the tenancy, after deducting any dues or costs for damages beyond normal wear and tear. The amount of security deposit is often regulated by state laws.

- **Essential Services:** A landlord cannot cut off or withhold essential services like water or electricity supply as a way to recover rent dues or for any other reason.`,
      },
      {
        heading: 'Rent Hikes & The Model Tenancy Act',
        text: `A landlord cannot increase the rent arbitrarily during the lease period unless it is specified in the rent agreement. Any increase must typically be mutually agreed upon. The Model Tenancy Act, 2021, aims to formalize the rental housing market. While not binding on states, it suggests that a landlord must give a three-month notice before revising rent.`
      },
    ],
  },
  {
    id: 'police-interaction-rights',
    title: 'Rights During Police Interaction',
    icon: UserGroupIcon,
    description: 'What to know when you are stopped, questioned, or arrested by the police.',
    content: [
      {
        heading: 'If You Are Stopped or Questioned',
        text: `
- You have the right to know why you are being stopped or questioned.
- You have the right to remain silent. You are not obligated to answer questions that might incriminate you (Article 20(3)).
- The police cannot use force or coercion during questioning.`,
      },
      {
        heading: 'Rights Upon Arrest',
        text: `
- **Right to be Informed of Grounds of Arrest:** The police must tell you the reason for your arrest (Section 50(1) CrPC).
- **Right to be Presented Before a Magistrate:** You must be produced before a magistrate within 24 hours of arrest (Article 22(2)).
- **Right to a Lawyer:** You have the right to consult a lawyer of your choice during interrogation and throughout the legal process (Article 22(1)).
- **Rights of Women:** A woman cannot be arrested after sunset and before sunrise, except in exceptional circumstances with a magistrate's permission. A female police officer must be present during the arrest and questioning of a woman.
- **Right to Free Legal Aid:** If you cannot afford a lawyer, you have the right to free legal aid provided by the state (Article 39A).
- **Right to Inform a Friend/Relative:** The police must inform a friend or relative of the arrested person about the arrest and the place of detention.`,
      },
      {
        heading: 'Key Procedures (FIR & Arrest)',
        text: `
- **Zero FIR:** You can file an FIR at any police station, regardless of jurisdiction. The station where it is filed will register it and later transfer it to the appropriate station.
- **D.K. Basu Guidelines:** The Supreme Court has laid down mandatory procedures for arrest, including that the arresting officer must wear a clear and visible identification and name tag, and a memo of arrest must be prepared and attested by a family member or a respectable person from the locality.
- **Medical Examination:** An arrested person has the right to a medical examination at the time of arrest to check for any injuries.`
      },
    ],
  },
  {
    id: 'rti-rights',
    title: 'Right to Information (RTI)',
    icon: InformationCircleIcon,
    description: 'How to use the RTI Act to get information from public authorities.',
    content: [
      {
        heading: 'What is the RTI Act, 2005?',
        text: `The Right to Information (RTI) Act is a law that empowers Indian citizens to request information from any public authority (a body of Government or "instrumentality of State"). The authority is legally required to reply expeditiously or within thirty days. The act also requires every public authority to computerise their records for wide dissemination and to proactively publish certain categories of information so that the citizens need minimum recourse to request for information formally.`
      },
      {
        heading: 'Who Can You Ask for Information?',
        text: `You can seek information from any "public authority". This includes all Central, State, and local government bodies, as well as organisations and NGOs that are substantially financed by the government.`
      },
      {
        heading: 'How to File an RTI Application',
        text: `1. **Identify the Public Information Officer (PIO):** Find the designated PIO of the department you need information from.
2. **Write the Application:** Write a simple application in English, Hindi, or the official language of the area. You can type or hand-write it.
3. **Be Specific:** Ask specific, clear questions. Avoid asking "why" questions. For example, instead of asking "Why was my road not repaired?", ask "How much fund was allocated for the repair of my road, and how much has been spent?".
4. **Pay the Fee:** A nominal application fee of ₹10 is required. You can pay this via cash, demand draft, or banker's cheque. Some states have online payment portals.
5. **Submit the Application:** You can submit it by post or in person. Many departments now have online RTI portals which are the easiest way to file.`
      },
      {
        heading: 'What Happens if You Don\'t Get a Response?',
        text: `If you do not receive a response within 30 days or are not satisfied with the response, you can file a 'First Appeal' with the First Appellate Authority in the same department. If you are still not satisfied, you can file a 'Second Appeal' with the Central or State Information Commission.`
      }
    ]
  },
];