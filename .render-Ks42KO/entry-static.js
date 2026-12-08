import { renderToString } from "react-dom/server";
import { useEffect, useRef, useState } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/Icons.tsx
var shapes = {
	arrow: /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("path", { d: "M4 12h15" }), /* @__PURE__ */ jsx("path", { d: "m13 6 6 6-6 6" })] }),
	diagonal: /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("path", { d: "M6 18 18 6M8 6h10v10" }) }),
	chevron: /* @__PURE__ */ jsx("path", { d: "m6 9 6 6 6-6" }),
	pin: /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("path", { d: "M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z" }), /* @__PURE__ */ jsx("circle", {
		cx: "12",
		cy: "10",
		r: "2.3"
	})] }),
	phone: /* @__PURE__ */ jsx("path", { d: "M8 3H4.5A1.5 1.5 0 0 0 3 4.6 17.8 17.8 0 0 0 19.4 21a1.5 1.5 0 0 0 1.6-1.5V16l-5-2-1.7 2.2a12.7 12.7 0 0 1-6.5-6.5L10 8 8 3Z" }),
	email: /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("rect", {
		x: "3",
		y: "5",
		width: "18",
		height: "14",
		rx: "1"
	}), /* @__PURE__ */ jsx("path", { d: "m3 7 9 6 9-6" })] }),
	menu: /* @__PURE__ */ jsx("path", { d: "M3 7h18M3 12h18M3 17h18" }),
	close: /* @__PURE__ */ jsx("path", { d: "m5 5 14 14M19 5 5 19" }),
	family: /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("circle", {
		cx: "9",
		cy: "7",
		r: "3"
	}), /* @__PURE__ */ jsx("path", { d: "M2.5 20v-2.2a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5V20M16 4.2a3 3 0 0 1 0 5.6M17.5 13a4.6 4.6 0 0 1 4 4.6V20" })] }),
	property: /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("path", { d: "M3 21h18M5 21V9l7-5 7 5v12M9.5 21v-6h5v6M2 11l10-7 10 7" }) }),
	business: /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("rect", {
		x: "3",
		y: "7.5",
		width: "18",
		height: "12.5",
		rx: "1.3"
	}), /* @__PURE__ */ jsx("path", { d: "M8.5 7.5V5A1.5 1.5 0 0 1 10 3.5h4A1.5 1.5 0 0 1 15.5 5v2.5M3 12.5a23 23 0 0 0 18 0M12 13v3" })] }),
	disputes: /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("path", { d: "M4 4.5h16v11H10l-4.5 4v-4H4zM8 9h8M8 12h5" }) }),
	banking: /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("path", { d: "M3 8h18L12 3 3 8ZM5 19h14M3 21h18M7 10.5v6M12 10.5v6M17 10.5v6" }) }),
	immigration: /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("circle", {
		cx: "12",
		cy: "12",
		r: "9"
	}), /* @__PURE__ */ jsx("path", { d: "M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" })] }),
	document: /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("path", { d: "M6 3h8l4 4v14H6zM14 3v5h4M9 12h6M9 16h6" }) }),
	clock: /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("circle", {
		cx: "12",
		cy: "12",
		r: "9"
	}), /* @__PURE__ */ jsx("path", { d: "M12 7v5l3 2" })] }),
	compass: /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("circle", {
		cx: "12",
		cy: "12",
		r: "9"
	}), /* @__PURE__ */ jsx("path", { d: "m15.5 8.5-2 5-5 2 2-5 5-2Z" })] })
};
function Icon({ name, size = 20 }) {
	return /* @__PURE__ */ jsx("svg", {
		"aria-hidden": "true",
		fill: "none",
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		stroke: "currentColor",
		strokeWidth: "1.45",
		strokeLinejoin: "round",
		strokeLinecap: "round",
		children: shapes[name]
	});
}
// src/site-content.ts
var firm = {
	name: "G.A. Okumu & Co. Advocates",
	wordmark: "G.A. Okumu & Co.",
	city: "Mombasa, Kenya",
	address: [
		"5th Floor, TSS Building",
		"Nkrumah Road, Mombasa",
		"Kenya"
	],
	hours: "Monday–Friday, 8.00 am–5.00 pm",
	email: "graceokumu2@gmail.com",
	phones: [{
		label: "+254 722 829 168",
		href: "tel:+254722829168"
	}, {
		label: "+254 735 515 291",
		href: "tel:+254735515291"
	}],
	directions: "https://www.google.com/maps/search/?api=1&query=TSS%20Building%2C%20Nkrumah%20Road%2C%20Mombasa%2C%20Kenya",
	homepage: {
		headline: "Clarity in complexity.",
		emphasis: "Counsel with purpose.",
		intro: "Legal advice and representation for individuals, families and businesses. Based in Mombasa, grounded in Kenyan law.",
		firmHeading: "Good counsel starts with understanding.",
		firmIntro: "G.A. Okumu & Co. Advocates is a Mombasa law firm advising individuals, families and businesses. We help clients understand their legal position and make informed decisions about what to do next."
	}
};
var navigation = [
	{
		label: "The Firm",
		href: "/about-us/"
	},
	{
		label: "Our People",
		href: "/our-people/"
	},
	{
		label: "Practice Areas",
		href: "/practice-areas/"
	},
	{
		label: "Insights",
		href: "/insights/"
	},
	{
		label: "Contact",
		href: "/contact-us/"
	}
];
var practices = [
	{
		slug: "family-law",
		name: "Family Law",
		icon: "family",
		summary: "Legal guidance when family circumstances change.",
		overview: "Family matters can be deeply personal. Start by identifying the decision you need to make, what is already agreed, and where you need advice. The firm can discuss your circumstances and explain which questions to address first.",
		concerns: [
			{
				title: "Changes in a relationship",
				text: "Ask about the legal questions that arise when a couple separates or when arrangements between family members need to change."
			},
			{
				title: "Arrangements for children",
				text: "Explain the practical arrangements in place and where you need guidance on making, reviewing or formalising them."
			},
			{
				title: "Family property and finances",
				text: "Bring a general description of the assets, obligations or financial arrangements that are relevant to your enquiry."
			}
		],
		related: "preparing-for-your-first-legal-conversation"
	},
	{
		slug: "property-law",
		name: "Property Law",
		icon: "property",
		summary: "Advice on property transactions, ownership and leases.",
		overview: "Whether you are acquiring, selling or leasing property, it is worth understanding what you are agreeing to before committing. The firm advises on property matters for individuals and businesses in Kenya.",
		concerns: [
			{
				title: "Buying or selling",
				text: "Discuss the property, your stage in the transaction and the key checks and documents the matter may call for."
			},
			{
				title: "Ownership and interests in land",
				text: "Ask what records or agreements may be relevant to understanding an ownership or title issue."
			},
			{
				title: "Leases and occupation",
				text: "Bring any proposed or existing lease and identify the terms, deadlines or obligations you would like to discuss."
			}
		],
		related: "before-you-commit-to-a-property-transaction"
	},
	{
		slug: "corporate-law",
		name: "Corporate Law",
		icon: "business",
		summary: "Counsel for businesses on company and commercial matters.",
		overview: "A commercial decision often has legal consequences that outlast the deal itself. The firm advises businesses on company matters and reviews agreements in light of the practical aims of a transaction.",
		concerns: [
			{
				title: "Company structure and governance",
				text: "Discuss how your business is organised, how decisions are made and what needs to change."
			},
			{
				title: "Commercial agreements",
				text: "Identify the purpose of the agreement and ask about the allocation of obligations, risk and responsibility."
			},
			{
				title: "Business transactions",
				text: "Outline the parties, expected timetable and main commercial terms so the scope of advice can be agreed."
			}
		],
		related: "questions-before-signing-a-commercial-agreement"
	},
	{
		slug: "civil-law",
		name: "Civil Law",
		icon: "disputes",
		summary: "Advice and representation in civil disputes.",
		overview: "A dispute is easier to assess when the facts, documents and desired outcomes are clear. The firm advises on civil matters and can discuss possible next steps based on the nature and stage of a disagreement.",
		concerns: [
			{
				title: "Assessing a dispute",
				text: "Prepare a brief chronology, identify the parties and keep any correspondence or notices that bear on the dispute."
			},
			{
				title: "Exploring resolution",
				text: "Discuss the practical outcome you are seeking and whether there is room for a negotiated resolution."
			},
			{
				title: "Existing proceedings",
				text: "Tell the firm promptly if there is a hearing date, a deadline or a document that requires a response."
			}
		],
		related: "preparing-for-your-first-legal-conversation"
	},
	{
		slug: "banking-finance",
		name: "Banking & Finance",
		icon: "banking",
		summary: "Legal advice on financing arrangements and documents.",
		overview: "Financing documents define how money is made available, what it costs and what happens if obligations are not met. The firm advises on banking and finance matters and can help you identify what needs closer review.",
		concerns: [
			{
				title: "Financing arrangements",
				text: "Identify the purpose of the financing, the parties involved and whether proposed terms have already been issued."
			},
			{
				title: "Security and guarantees",
				text: "Explain whether any assets or guarantees are proposed and who would be undertaking the obligations."
			},
			{
				title: "Document review",
				text: "Ask about the terms that matter most to your circumstances, including conditions, repayment and changes to the arrangement."
			}
		],
		related: "questions-before-signing-a-commercial-agreement"
	},
	{
		slug: "immigration-law",
		name: "Immigration Law",
		icon: "immigration",
		summary: "Guidance on immigration matters for individuals and organisations.",
		overview: "Immigration questions often involve several parties and deadlines. The firm advises individuals, families and organisations on immigration matters connected with Kenya.",
		concerns: [
			{
				title: "Living or working in Kenya",
				text: "Describe the reason for your stay and the timing you have in mind. Ask about the steps and documents relevant to your circumstances."
			},
			{
				title: "Organisational enquiries",
				text: "Explain the role, location and timescale involved when a business is planning a move or engagement."
			},
			{
				title: "Existing applications",
				text: "Note the type and stage of your application and any correspondence or deadlines. Do not include passport details in an initial enquiry."
			}
		],
		related: "preparing-for-your-first-legal-conversation"
	}
];
var people = [];
var approach = [
	{
		title: "Understand the matter",
		text: "Start with the circumstances, the people involved and the decision you need to make."
	},
	{
		title: "Explain the options",
		text: "Discuss the available routes, their practical implications and the questions that still need answers."
	},
	{
		title: "Agree the next step",
		text: "Set a clear scope for further advice or representation before proceeding."
	}
];
var insights = [
	{
		slug: "preparing-for-your-first-legal-conversation",
		category: "Working with an advocate",
		title: "Preparing for your first legal conversation",
		excerpt: "A short guide to organising the facts and getting more from an initial conversation.",
		readTime: "3 min read",
		sections: [
			{
				title: "Start with the decision you need to make",
				text: "Write down what prompted you to seek advice now. You might need to respond to a letter, review a proposed agreement or understand your options before an important conversation. A clear question is more useful than a long account at this stage."
			},
			{
				title: "Put the key events in order",
				text: "Make a brief timeline of the events that led to your enquiry. Note any notices, appointments or response dates that apply. Keep the original documents so you can refer to them if the advocate asks, but do not send them in your first message."
			},
			{
				title: "Ask how the engagement will work",
				text: "Ask what the first meeting can cover, how the firm will check for conflicts and when the scope and cost of any further work can be agreed. Leave the conversation knowing what information is needed and who will take the next step."
			}
		]
	},
	{
		slug: "before-you-commit-to-a-property-transaction",
		category: "Property",
		title: "Before you commit to a property transaction",
		excerpt: "What to gather, and what to ask, before reviewing the terms of a property deal.",
		readTime: "3 min read",
		sections: [
			{
				title: "Identify the property and the people involved",
				text: "Gather the basic description of the property and the names of the parties you are dealing with. Note whether an agent or another representative is involved. Explain whether the transaction is a purchase, a sale or a lease, and how far it has progressed."
			},
			{
				title: "Separate what was discussed from what is written",
				text: "List the price, deposit, proposed timetable and any conditions as you understand them. Compare this list with the written offer or draft agreement. Highlight anything that is missing, unclear or different from what you expected."
			},
			{
				title: "Agree the questions for review",
				text: "Ask your advocate what should be checked before you pay money or sign. Mention any deadline imposed by the other party, and do not assume that the same checks apply to every transaction."
			}
		]
	},
	{
		slug: "questions-before-signing-a-commercial-agreement",
		category: "Commercial",
		title: "Three questions before signing a commercial agreement",
		excerpt: "A practical starting point for a discussion about commercial terms and obligations.",
		readTime: "3 min read",
		sections: [
			{
				title: "Who is responsible for what?",
				text: "Check that the parties and responsibilities reflect the deal you intended to make. Write down who will supply what, when payment is due, and who will confirm that the work or delivery has been accepted."
			},
			{
				title: "What happens if the plan changes?",
				text: "Discuss likely changes to the timing, price or scope. Ask how changes will be agreed, what happens if delivery is delayed, and whether a missed milestone has consequences elsewhere in the agreement."
			},
			{
				title: "How does the agreement end?",
				text: "Review the intended term, any renewal and the ways either side can bring the relationship to a close. Include the obligations that might continue afterwards, such as returning property or settling unpaid amounts, in the questions you take to your advocate."
			}
		]
	}
];
// src/routes.ts
var standardPages = [
	{
		path: "/",
		title: "G.A. Okumu & Co. Advocates | Mombasa, Kenya",
		description: firm.homepage.intro
	},
	{
		path: "/about-us/",
		title: "About the Firm",
		description: "Get to know G.A. Okumu & Co. Advocates, a legal practice based in Mombasa, Kenya."
	},
	{
		path: "/our-people/",
		title: "Our People",
		description: "Find out how to connect with an advocate at G.A. Okumu & Co. Advocates."
	},
	{
		path: "/practice-areas/",
		title: "Practice Areas",
		description: "Explore family, property, corporate, civil, banking and immigration law services."
	},
	{
		path: "/insights/",
		title: "Insights",
		description: "Practical reading to help you prepare for a conversation with an advocate."
	},
	{
		path: "/contact-us/",
		title: "Contact the Firm",
		description: "Telephone, email and directions for G.A. Okumu & Co. Advocates in Mombasa."
	},
	{
		path: "/privacy/",
		title: "Privacy Notice",
		description: "How this website handles contact information and links to other services."
	},
	{
		path: "/legal-notice/",
		title: "Legal Notice",
		description: "Important information about using this website and making a general enquiry."
	}
];
var practicePath = (slug) => `/practice-areas/${slug}/`;
var personPath = (slug) => `/our-people/${slug}/`;
var insightPath = (slug) => `/insights/${slug}/`;
var contactPath = (slug) => `/contact-us/${slug ? `?topic=${encodeURIComponent(slug)}#enquiry` : ""}`;
var pages = [
	...standardPages,
	...practices.map((p) => ({
		path: practicePath(p.slug),
		title: p.name,
		description: p.summary
	})),
	...people.map((p) => ({
		path: personPath(p.slug),
		title: p.name,
		description: `${p.designation} at ${firm.name}.`
	})),
	...insights.map((p) => ({
		path: insightPath(p.slug),
		title: p.title,
		description: p.excerpt
	}))
];
var legacyRedirects = { "/blog/": "/insights/" };
function pagePath(pathname) {
	const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "") + "/";
	return legacyRedirects[path] ?? path;
}
function pageMeta(path) {
	const page = pages.find((p) => p.path === path);
	return {
		title: page?.path === "/" ? page.title : `${page?.title ?? "Page not found"} | ${firm.name}`,
		description: page?.description ?? "The requested page could not be found.",
		found: Boolean(page)
	};
}
// src/App.tsx
var asset = (name) => `/images/${name}`;
var number = (index) => String(index + 1).padStart(2, "0");
var emailLink = `mailto:${firm.email}`;
function Brand() {
	return /* @__PURE__ */ jsxs("a", {
		className: "brand",
		href: "/",
		"aria-label": `${firm.name} — home`,
		children: [/* @__PURE__ */ jsx("img", {
			src: asset("crest.webp"),
			alt: "",
			width: "55",
			height: "44"
		}), /* @__PURE__ */ jsxs("span", {
			className: "brand-wordmark",
			children: [firm.wordmark, /* @__PURE__ */ jsx("span", { children: "Advocates" })]
		})]
	});
}
function Label({ children }) {
	return /* @__PURE__ */ jsxs("p", {
		className: "eyebrow",
		children: [/* @__PURE__ */ jsx("span", { "aria-hidden": "true" }), children]
	});
}
function Action({ href, children, style = "dark", icon = "arrow" }) {
	return /* @__PURE__ */ jsxs("a", {
		className: `action action-${style}`,
		href,
		children: [children, /* @__PURE__ */ jsx(Icon, {
			name: icon,
			size: 19
		})]
	});
}
function Header({ path }) {
	const [practicesOpen, setPracticesOpen] = useState(false);
	const [mobileOpen, setMobileOpen] = useState(false);
	const dropdown = useRef(null);
	const toggle = useRef(null);
	const mobileToggle = useRef(null);
	useEffect(() => {
		if (!practicesOpen && !mobileOpen) return;
		function closeOnEscape(event) {
			if (event.key !== "Escape") return;
			if (practicesOpen) {
				setPracticesOpen(false);
				toggle.current?.focus();
			} else if (mobileOpen) {
				setMobileOpen(false);
				mobileToggle.current?.focus();
			}
		}
		function closeOnOutside(event) {
			if (event.target instanceof Node && !dropdown.current?.contains(event.target)) setPracticesOpen(false);
		}
		document.addEventListener("keydown", closeOnEscape);
		document.addEventListener("pointerdown", closeOnOutside);
		return () => {
			document.removeEventListener("keydown", closeOnEscape);
			document.removeEventListener("pointerdown", closeOnOutside);
		};
	}, [practicesOpen, mobileOpen]);
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx("a", {
			className: "skip-link",
			href: "#main",
			children: "Skip to content"
		}),
		/* @__PURE__ */ jsx("div", {
			className: "utility",
			children: /* @__PURE__ */ jsxs("div", {
				className: "wrap utility-inner",
				children: [/* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx(Icon, {
					name: "pin",
					size: 15
				}), firm.city] }), /* @__PURE__ */ jsxs("div", {
					className: "utility-contact",
					children: [/* @__PURE__ */ jsxs("a", {
						href: firm.phones[0].href,
						children: [/* @__PURE__ */ jsx(Icon, {
							name: "phone",
							size: 14
						}), firm.phones[0].label]
					}), /* @__PURE__ */ jsxs("a", {
						className: "utility-email",
						href: emailLink,
						children: [/* @__PURE__ */ jsx(Icon, {
							name: "email",
							size: 16
						}), firm.email]
					})]
				})]
			})
		}),
		/* @__PURE__ */ jsx("header", {
			className: "site-header",
			children: /* @__PURE__ */ jsxs("div", {
				className: "wrap header-inner",
				children: [
					/* @__PURE__ */ jsx(Brand, {}),
					/* @__PURE__ */ jsx("nav", {
						id: "main-nav",
						className: mobileOpen ? "main-nav is-open" : "main-nav",
						"aria-label": "Main navigation",
						children: navigation.map((item) => {
							const active = path.startsWith(item.href);
							const link = /* @__PURE__ */ jsx("a", {
								href: item.href,
								className: active ? "nav-link active" : "nav-link",
								"aria-current": path === item.href ? "page" : void 0,
								children: item.label
							});
							if (item.href !== "/practice-areas/") return /* @__PURE__ */ jsx("div", {
								className: "nav-item",
								children: link
							}, item.href);
							return /* @__PURE__ */ jsxs("div", {
								className: "nav-item nav-dropdown",
								ref: dropdown,
								onBlur: (event) => {
									if (!event.currentTarget.contains(event.relatedTarget)) setPracticesOpen(false);
								},
								children: [/* @__PURE__ */ jsxs("div", {
									className: "nav-split",
									children: [link, /* @__PURE__ */ jsx("button", {
										ref: toggle,
										type: "button",
										className: "dropdown-toggle",
										"aria-expanded": practicesOpen,
										"aria-controls": "practice-menu",
										"aria-label": practicesOpen ? "Hide practice areas" : "Show practice areas",
										onClick: () => setPracticesOpen((open) => !open),
										children: /* @__PURE__ */ jsx(Icon, {
											name: "chevron",
											size: 14
										})
									})]
								}), /* @__PURE__ */ jsxs("div", {
									className: "dropdown-panel",
									id: "practice-menu",
									hidden: !practicesOpen,
									children: [/* @__PURE__ */ jsx("p", { children: "Explore our expertise" }), practices.map((practice) => /* @__PURE__ */ jsxs("a", {
										href: practicePath(practice.slug),
										"aria-current": path === practicePath(practice.slug) ? "page" : void 0,
										children: [
											/* @__PURE__ */ jsx(Icon, {
												name: practice.icon,
												size: 18
											}),
											practice.name,
											/* @__PURE__ */ jsx(Icon, {
												name: "arrow",
												size: 16
											})
										]
									}, practice.slug))]
								})]
							}, item.href);
						})
					}),
					/* @__PURE__ */ jsx("div", {
						className: "header-action",
						children: /* @__PURE__ */ jsx(Action, {
							href: "/contact-us/#enquiry",
							style: "outline",
							icon: "diagonal",
							children: "Make an Enquiry"
						})
					}),
					/* @__PURE__ */ jsxs("button", {
						ref: mobileToggle,
						className: "mobile-toggle",
						type: "button",
						"aria-controls": "main-nav",
						"aria-expanded": mobileOpen,
						onClick: () => {
							setMobileOpen((open) => !open);
							setPracticesOpen(false);
						},
						children: [mobileOpen ? "Close" : "Menu", /* @__PURE__ */ jsx(Icon, {
							name: mobileOpen ? "close" : "menu",
							size: 22
						})]
					})
				]
			})
		})
	] });
}
function Hero() {
	const { headline, emphasis, intro } = firm.homepage;
	return /* @__PURE__ */ jsxs("section", {
		className: "hero",
		"aria-labelledby": "hero-heading",
		children: [/* @__PURE__ */ jsx("div", {
			className: "hero-image",
			children: /* @__PURE__ */ jsx("img", {
				src: asset("hero-1536.webp"),
				srcSet: `${asset("hero-768.webp")} 768w, ${asset("hero-1536.webp")} 1536w`,
				sizes: "(max-width: 700px) 100vw, 65vw",
				alt: "",
				width: "1536",
				height: "1024",
				fetchPriority: "high"
			})
		}), /* @__PURE__ */ jsxs("div", {
			className: "wrap hero-inner",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "hero-copy",
				children: [
					/* @__PURE__ */ jsx(Label, { children: "Advocates in Mombasa, Kenya" }),
					/* @__PURE__ */ jsxs("h1", {
						id: "hero-heading",
						children: [headline, /* @__PURE__ */ jsx("em", { children: emphasis })]
					}),
					/* @__PURE__ */ jsx("p", {
						className: "hero-intro",
						children: intro
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "hero-actions",
						children: [/* @__PURE__ */ jsx(Action, {
							href: "/practice-areas/",
							style: "gold",
							children: "Explore Our Expertise"
						}), /* @__PURE__ */ jsx(Action, {
							href: "/contact-us/",
							style: "light",
							icon: "diagonal",
							children: "Contact the Firm"
						})]
					})
				]
			}), /* @__PURE__ */ jsxs("span", {
				className: "hero-caption",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ jsx("i", {}),
					" THE KENYAN COAST ",
					/* @__PURE__ */ jsx("span", { children: " / " }),
					" 01"
				]
			})]
		})]
	});
}
function FirmImage() {
	return /* @__PURE__ */ jsxs("figure", {
		className: "firm-image",
		children: [/* @__PURE__ */ jsx("img", {
			src: asset("firm-720.webp"),
			width: "720",
			height: "960",
			alt: "",
			loading: "lazy",
			decoding: "async"
		}), /* @__PURE__ */ jsxs("figcaption", { children: [
			"01 ",
			/* @__PURE__ */ jsx("span", {}),
			" An architectural study"
		] })]
	});
}
function PracticeGrid() {
	return /* @__PURE__ */ jsx("ol", {
		className: "practice-grid",
		children: practices.map((practice, index) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", {
			className: "practice-tile",
			href: practicePath(practice.slug),
			children: [
				/* @__PURE__ */ jsxs("span", {
					className: "practice-top",
					children: [/* @__PURE__ */ jsx(Icon, {
						name: practice.icon,
						size: 29
					}), /* @__PURE__ */ jsx("span", {
						"aria-hidden": "true",
						children: number(index)
					})]
				}),
				/* @__PURE__ */ jsx("h3", { children: practice.name }),
				/* @__PURE__ */ jsx("p", { children: practice.summary }),
				/* @__PURE__ */ jsx("span", {
					className: "practice-arrow",
					children: /* @__PURE__ */ jsx(Icon, {
						name: "diagonal",
						size: 21
					})
				})
			]
		}) }, practice.slug))
	});
}
function Approach() {
	return /* @__PURE__ */ jsx("section", {
		className: "section approach-section",
		children: /* @__PURE__ */ jsxs("div", {
			className: "wrap",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "section-heading",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Label, { children: "How we work" }), /* @__PURE__ */ jsx("h2", { children: "From questions to next steps." })] }), /* @__PURE__ */ jsx("p", { children: "A legal conversation should leave you with a clearer sense of where you stand and what to do next." })]
			}), /* @__PURE__ */ jsx("ol", {
				className: "steps",
				children: approach.map((step, index) => /* @__PURE__ */ jsxs("li", { children: [
					/* @__PURE__ */ jsxs("p", {
						className: "step-index",
						children: ["/", number(index)]
					}),
					/* @__PURE__ */ jsx("h3", { children: step.title }),
					/* @__PURE__ */ jsx("p", { children: step.text })
				] }, step.title))
			})]
		})
	});
}
function PeopleFeature() {
	return /* @__PURE__ */ jsx("section", {
		className: "people-feature",
		children: /* @__PURE__ */ jsxs("div", {
			className: "wrap people-feature-inner",
			children: [/* @__PURE__ */ jsx("div", {
				className: "people-art",
				"aria-hidden": "true",
				children: /* @__PURE__ */ jsxs("span", { children: ["GA", /* @__PURE__ */ jsx("span", { children: "." })] })
			}), /* @__PURE__ */ jsxs("div", {
				className: "people-feature-copy",
				children: [
					/* @__PURE__ */ jsx(Label, { children: "Our People" }),
					/* @__PURE__ */ jsxs("h2", { children: [
						"Behind every matter,",
						/* @__PURE__ */ jsx("br", {}),
						/* @__PURE__ */ jsx("em", { children: "a conversation." })
					] }),
					/* @__PURE__ */ jsx("p", { children: "The right starting point is a conversation with someone who understands the kind of issue you are facing. Our office can direct you to the appropriate advocate." }),
					/* @__PURE__ */ jsx(Action, {
						href: "/our-people/",
						style: "light",
						children: "Get to Know the Firm"
					})
				]
			})]
		})
	});
}
function InsightList({ items = insights, heading = "h3" }) {
	const Heading = heading;
	return /* @__PURE__ */ jsx("ol", {
		className: "insight-list",
		children: items.map((item) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", {
			href: insightPath(item.slug),
			children: [
				/* @__PURE__ */ jsxs("span", {
					className: "insight-meta",
					children: [item.category, /* @__PURE__ */ jsx("span", { children: item.readTime })]
				}),
				/* @__PURE__ */ jsx(Heading, { children: item.title }),
				/* @__PURE__ */ jsx("p", { children: item.excerpt }),
				/* @__PURE__ */ jsx("span", {
					className: "insight-arrow",
					children: /* @__PURE__ */ jsx(Icon, {
						name: "diagonal",
						size: 22
					})
				})
			]
		}) }, item.slug))
	});
}
function ContactBand({ topic }) {
	return /* @__PURE__ */ jsx("section", {
		className: "contact-band",
		children: /* @__PURE__ */ jsxs("div", {
			className: "wrap contact-band-inner",
			children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Label, { children: "Begin a conversation" }), /* @__PURE__ */ jsx("h2", { children: "What can we help you with?" })] }), /* @__PURE__ */ jsx(Action, {
				href: contactPath(topic),
				style: "gold",
				icon: "diagonal",
				children: "Discuss a Legal Matter"
			})]
		})
	});
}
function Home() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(Hero, {}),
		/* @__PURE__ */ jsx("div", {
			className: "attributes",
			children: /* @__PURE__ */ jsxs("div", {
				className: "wrap attributes-inner",
				children: [
					/* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx(Icon, {
						name: "pin",
						size: 21
					}), "Based in Mombasa"] }),
					/* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx(Icon, {
						name: "family",
						size: 21
					}), "For individuals, families & businesses"] }),
					/* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx(Icon, {
						name: "compass",
						size: 21
					}), "Grounded in Kenyan law"] })
				]
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "section",
			children: /* @__PURE__ */ jsxs("div", {
				className: "wrap firm-story",
				children: [/* @__PURE__ */ jsx(FirmImage, {}), /* @__PURE__ */ jsxs("div", {
					className: "firm-copy",
					children: [
						/* @__PURE__ */ jsx(Label, { children: "The Firm" }),
						/* @__PURE__ */ jsx("h2", { children: firm.homepage.firmHeading }),
						/* @__PURE__ */ jsx("p", {
							className: "lead",
							children: firm.homepage.firmIntro
						}),
						/* @__PURE__ */ jsx(Action, {
							href: "/about-us/",
							style: "text",
							children: "Discover the Firm"
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "section practice-section",
			children: /* @__PURE__ */ jsxs("div", {
				className: "wrap",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "section-heading",
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Label, { children: "Practice Areas" }), /* @__PURE__ */ jsx("h2", { children: "Expertise for the matters that matter." })] }), /* @__PURE__ */ jsx("p", { children: "From personal decisions to commercial transactions, explore the areas in which the firm can advise." })]
					}),
					/* @__PURE__ */ jsx(PracticeGrid, {}),
					/* @__PURE__ */ jsx("div", {
						className: "section-action",
						children: /* @__PURE__ */ jsx(Action, {
							href: "/practice-areas/",
							style: "outline",
							children: "View All Practice Areas"
						})
					})
				]
			})
		}),
		/* @__PURE__ */ jsx(PeopleFeature, {}),
		/* @__PURE__ */ jsx(Approach, {}),
		/* @__PURE__ */ jsx("section", {
			className: "section insight-section",
			children: /* @__PURE__ */ jsxs("div", {
				className: "wrap",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "section-heading",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Label, { children: "Insights" }), /* @__PURE__ */ jsx("h2", { children: "Before the first conversation." })] }), /* @__PURE__ */ jsx(Action, {
						href: "/insights/",
						style: "text",
						children: "Explore Insights"
					})]
				}), /* @__PURE__ */ jsx(InsightList, {})]
			})
		}),
		/* @__PURE__ */ jsx(ContactBand, {})
	] });
}
function PageIntro({ label, title, text, children }) {
	return /* @__PURE__ */ jsx("section", {
		className: "page-intro",
		children: /* @__PURE__ */ jsxs("div", {
			className: "wrap page-intro-inner",
			children: [
				/* @__PURE__ */ jsx(Label, { children: label }),
				/* @__PURE__ */ jsx("h1", { children: title }),
				text && /* @__PURE__ */ jsx("p", {
					className: "lead",
					children: text
				}),
				children
			]
		})
	});
}
function About() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageIntro, {
			label: "The Firm",
			title: "Counsel grounded in understanding.",
			text: firm.homepage.firmIntro
		}),
		/* @__PURE__ */ jsx("section", {
			className: "section",
			children: /* @__PURE__ */ jsxs("div", {
				className: "wrap firm-story",
				children: [/* @__PURE__ */ jsx(FirmImage, {}), /* @__PURE__ */ jsxs("div", {
					className: "firm-copy",
					children: [
						/* @__PURE__ */ jsx(Label, { children: "Our perspective" }),
						/* @__PURE__ */ jsx("h2", { children: "Based in Mombasa. Focused on your next step." }),
						/* @__PURE__ */ jsx("p", {
							className: "lead",
							children: "Our office is on Nkrumah Road in central Mombasa. The firm’s work spans private matters, property and commercial transactions, financing, immigration and civil disputes."
						}),
						/* @__PURE__ */ jsx("p", { children: "We aim to explain the legal questions in plain language, discuss what is practical and agree the scope of any further work. Where information is sensitive, ask us how to share it before sending documents." }),
						/* @__PURE__ */ jsx(Action, {
							href: "/our-people/",
							style: "text",
							children: "Our People"
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ jsx(Approach, {}),
		/* @__PURE__ */ jsx(ContactBand, {})
	] });
}
function Portrait({ person }) {
	if (!person.portrait) return null;
	const source = person.portrait.startsWith("/images/") ? asset(person.portrait.slice(8)) : person.portrait;
	return /* @__PURE__ */ jsx("img", {
		className: "portrait",
		src: source,
		alt: `Portrait of ${person.name}`,
		loading: "lazy"
	});
}
function PeopleIndex() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageIntro, {
			label: "Our People",
			title: "The people behind the advice.",
			text: "Start with the nature of your matter. The Mombasa office can put you in touch with the appropriate advocate."
		}),
		/* @__PURE__ */ jsx("section", {
			className: "section",
			children: /* @__PURE__ */ jsx("div", {
				className: "wrap",
				children: people.length > 0 ? /* @__PURE__ */ jsx("ul", {
					className: "person-list",
					children: people.map((person) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", {
						href: personPath(person.slug),
						children: [
							/* @__PURE__ */ jsx(Portrait, { person }),
							/* @__PURE__ */ jsx("h2", { children: person.name }),
							/* @__PURE__ */ jsx("p", { children: person.designation }),
							/* @__PURE__ */ jsx(Icon, { name: "diagonal" })
						]
					}) }, person.slug))
				}) : /* @__PURE__ */ jsxs("div", {
					className: "editorial-grid",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Label, { children: "Speak with the firm" }), /* @__PURE__ */ jsx("h2", { children: "Find the right point of contact." })] }), /* @__PURE__ */ jsxs("div", {
						className: "prose",
						children: [
							/* @__PURE__ */ jsx("p", { children: "Individual advocate profiles are not currently published here. If you would like to enquire about an advocate’s experience or find out who can assist with a particular issue, contact the office with a short, general description of the matter." }),
							/* @__PURE__ */ jsx("p", { children: "For a practical starting point, you can browse the firm’s main areas of work before getting in touch." }),
							/* @__PURE__ */ jsx(Action, {
								href: "/practice-areas/",
								style: "text",
								children: "Explore Our Expertise"
							})
						]
					})]
				})
			})
		}),
		/* @__PURE__ */ jsx(ContactBand, {})
	] });
}
function PersonPage({ person }) {
	const related = practices.filter((practice) => person.practices.includes(practice.slug));
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageIntro, {
			label: "Our People",
			title: person.name,
			text: person.designation,
			children: /* @__PURE__ */ jsx(Action, {
				href: "/our-people/",
				style: "text",
				children: "Back to Our People"
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "section",
			children: /* @__PURE__ */ jsxs("div", {
				className: "wrap editorial-grid",
				children: [/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx(Portrait, { person }),
					person.qualifications?.length ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("h2", { children: "Qualifications" }), /* @__PURE__ */ jsx("ul", { children: person.qualifications.map((item) => /* @__PURE__ */ jsx("li", { children: item }, item)) })] }) : null,
					person.admission && /* @__PURE__ */ jsx("p", { children: person.admission })
				] }), /* @__PURE__ */ jsxs("div", {
					className: "prose",
					children: [
						/* @__PURE__ */ jsx("h2", { children: "Professional biography" }),
						person.biography.map((paragraph) => /* @__PURE__ */ jsx("p", { children: paragraph }, paragraph)),
						related.length > 0 && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("h3", { children: "Practice areas" }), /* @__PURE__ */ jsx("ul", { children: related.map((p) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
							href: practicePath(p.slug),
							children: p.name
						}) }, p.slug)) })] })
					]
				})]
			})
		}),
		/* @__PURE__ */ jsx(ContactBand, {})
	] });
}
function PracticesIndex() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageIntro, {
			label: "Our Expertise",
			title: "Practice areas.",
			text: "Explore the firm’s services and find the right starting point for a personal, property or business matter."
		}),
		/* @__PURE__ */ jsx("section", {
			className: "section",
			children: /* @__PURE__ */ jsxs("div", {
				className: "wrap",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "list-heading",
					children: "Explore by area of law"
				}), /* @__PURE__ */ jsx(PracticeGrid, {})]
			})
		}),
		/* @__PURE__ */ jsx(ContactBand, {})
	] });
}
function PracticePage({ practice }) {
	const related = insights.find((item) => item.slug === practice.related);
	const advocates = people.filter((person) => person.practices.includes(practice.slug));
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageIntro, {
			label: "Practice Areas",
			title: practice.name,
			text: practice.summary,
			children: /* @__PURE__ */ jsx(Action, {
				href: contactPath(practice.slug),
				children: "Make an Enquiry"
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "section",
			children: /* @__PURE__ */ jsxs("div", {
				className: "wrap editorial-grid",
				children: [/* @__PURE__ */ jsxs("aside", {
					className: "sidebar",
					children: [/* @__PURE__ */ jsx(Label, { children: "Our Expertise" }), /* @__PURE__ */ jsx("nav", {
						"aria-label": "Practice areas",
						children: /* @__PURE__ */ jsx("ul", { children: practices.map((item) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", {
							"aria-current": item.slug === practice.slug ? "page" : void 0,
							href: practicePath(item.slug),
							children: [item.name, /* @__PURE__ */ jsx(Icon, {
								name: "arrow",
								size: 16
							})]
						}) }, item.slug)) })
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "prose",
					children: [
						/* @__PURE__ */ jsx("h2", { children: "About this practice" }),
						/* @__PURE__ */ jsx("p", {
							className: "lead",
							children: practice.overview
						}),
						/* @__PURE__ */ jsx("h2", { children: "What you may want to discuss" }),
						/* @__PURE__ */ jsx("ol", {
							className: "concern-list",
							children: practice.concerns.map((item, index) => /* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("span", {
								"aria-hidden": "true",
								children: number(index)
							}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", { children: item.title }), /* @__PURE__ */ jsx("p", { children: item.text })] })] }, item.title))
						}),
						/* @__PURE__ */ jsx("h2", { children: "Taking the next step" }),
						/* @__PURE__ */ jsx("p", { children: "Tell us briefly what has happened, what you would like to do and whether a deadline applies. The firm can then discuss whether it can assist and what information it needs for a fuller assessment." }),
						advocates.length > 0 && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("h3", { children: "Advocates in this practice" }), /* @__PURE__ */ jsx("ul", { children: advocates.map((person) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
							href: personPath(person.slug),
							children: person.name
						}) }, person.slug)) })] })
					]
				})]
			})
		}),
		related && /* @__PURE__ */ jsx("section", {
			className: "section insight-section",
			children: /* @__PURE__ */ jsxs("div", {
				className: "wrap",
				children: [
					/* @__PURE__ */ jsx(Label, { children: "Related reading" }),
					/* @__PURE__ */ jsx("h2", {
						className: "list-heading",
						children: "An insight to get you started."
					}),
					/* @__PURE__ */ jsx(InsightList, { items: [related] })
				]
			})
		}),
		/* @__PURE__ */ jsx(ContactBand, { topic: practice.slug })
	] });
}
function InsightsIndex() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageIntro, {
			label: "Insights",
			title: "A clearer starting point.",
			text: "Practical reading to help you organise the facts, ask better questions and prepare for a conversation with an advocate."
		}),
		/* @__PURE__ */ jsx("section", {
			className: "section",
			children: /* @__PURE__ */ jsx("div", {
				className: "wrap",
				children: /* @__PURE__ */ jsx(InsightList, { heading: "h2" })
			})
		}),
		/* @__PURE__ */ jsx(ContactBand, {})
	] });
}
function ArticlePage({ item }) {
	const date = item.publishedAt ? (/* @__PURE__ */ new Date(`${item.publishedAt}T12:00:00Z`)).toLocaleDateString("en-KE", {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC"
	}) : null;
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageIntro, {
			label: item.category,
			title: item.title,
			text: item.excerpt,
			children: /* @__PURE__ */ jsxs("p", {
				className: "article-meta",
				children: [
					item.author && /* @__PURE__ */ jsxs(Fragment, { children: [
						item.author,
						" ",
						/* @__PURE__ */ jsx("span", {
							"aria-hidden": "true",
							children: "/"
						}),
						" "
					] }),
					date && /* @__PURE__ */ jsxs(Fragment, { children: [
						/* @__PURE__ */ jsx("time", {
							dateTime: item.publishedAt,
							children: date
						}),
						" ",
						/* @__PURE__ */ jsx("span", {
							"aria-hidden": "true",
							children: "/"
						}),
						" "
					] }),
					item.readTime,
					" ",
					/* @__PURE__ */ jsx("span", {
						"aria-hidden": "true",
						children: "/"
					}),
					" General information"
				]
			})
		}),
		/* @__PURE__ */ jsx("div", {
			className: "section",
			children: /* @__PURE__ */ jsxs("article", {
				className: "article-wrap prose",
				children: [
					/* @__PURE__ */ jsx(Action, {
						href: "/insights/",
						style: "text",
						children: "Back to Insights"
					}),
					item.sections.map((section) => /* @__PURE__ */ jsxs("section", { children: [/* @__PURE__ */ jsx("h2", { children: section.title }), /* @__PURE__ */ jsx("p", { children: section.text })] }, section.title)),
					/* @__PURE__ */ jsx("p", {
						className: "notice",
						children: "This article provides general information, not legal advice. Seek advice specific to your circumstances before acting."
					})
				]
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "section insight-section",
			children: /* @__PURE__ */ jsxs("div", {
				className: "wrap",
				children: [
					/* @__PURE__ */ jsx(Label, { children: "Continue reading" }),
					/* @__PURE__ */ jsx("h2", {
						className: "list-heading",
						children: "Related insights."
					}),
					/* @__PURE__ */ jsx(InsightList, { items: insights.filter((related) => related !== item) })
				]
			})
		})
	] });
}
function Enquiry() {
	const [topic, setTopic] = useState("");
	const [method, setMethod] = useState("email");
	const [draft, setDraft] = useState("");
	const [ready, setReady] = useState(false);
	const result = useRef(null);
	useEffect(() => {
		const requested = new URLSearchParams(window.location.search).get("topic");
		if (practices.some((item) => item.slug === requested)) setTopic(requested ?? "");
		setReady(true);
	}, []);
	useEffect(() => {
		if (draft) result.current?.focus();
	}, [draft]);
	function prepare(event) {
		event.preventDefault();
		const data = new FormData(event.currentTarget);
		const name = String(data.get("name") ?? "").trim();
		const email = String(data.get("email") ?? "").trim();
		const phone = String(data.get("telephone") ?? "").trim();
		const preferred = method === "phone" ? "Telephone" : "Email";
		const subject = `${practices.find((item) => item.slug === topic)?.name ?? "General enquiry"} — website enquiry`;
		const body = [
			...[
				`Name: ${name}`,
				`Email: ${email}`,
				...phone ? [`Telephone: ${phone}`] : [],
				`Preferred contact method: ${preferred}`
			],
			"",
			String(data.get("message") ?? "").trim()
		].join("\r\n");
		setDraft(`${emailLink}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
	}
	return /* @__PURE__ */ jsxs("div", {
		className: "enquiry",
		id: "enquiry",
		children: [
			/* @__PURE__ */ jsx(Label, { children: "General enquiries" }),
			/* @__PURE__ */ jsx("h2", { children: "Prepare an enquiry." }),
			/* @__PURE__ */ jsx("p", { children: "This form prepares a draft in your email app. Nothing is sent through the website." }),
			/* @__PURE__ */ jsxs("form", {
				method: "dialog",
				onSubmit: prepare,
				onChange: () => {
					if (draft) setDraft("");
				},
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "form-row",
						children: [/* @__PURE__ */ jsxs("label", { children: ["Full name", /* @__PURE__ */ jsx("input", {
							name: "name",
							autoComplete: "name",
							required: true,
							maxLength: 100,
							pattern: ".*\\S.*"
						})] }), /* @__PURE__ */ jsxs("label", { children: ["Email address", /* @__PURE__ */ jsx("input", {
							name: "email",
							type: "email",
							autoComplete: "email",
							required: true,
							maxLength: 120
						})] })]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "form-row",
						children: [/* @__PURE__ */ jsxs("label", { children: [
							"Telephone ",
							method !== "phone" && /* @__PURE__ */ jsx("span", { children: "(optional)" }),
							/* @__PURE__ */ jsx("input", {
								name: "telephone",
								type: "tel",
								autoComplete: "tel",
								maxLength: 40,
								required: method === "phone"
							})
						] }), /* @__PURE__ */ jsxs("label", { children: ["Preferred contact", /* @__PURE__ */ jsxs("select", {
							name: "method",
							value: method,
							onChange: (event) => setMethod(event.target.value),
							children: [/* @__PURE__ */ jsx("option", {
								value: "email",
								children: "Email"
							}), /* @__PURE__ */ jsx("option", {
								value: "phone",
								children: "Telephone"
							})]
						})] })]
					}),
					/* @__PURE__ */ jsxs("label", { children: ["Nature of your enquiry", /* @__PURE__ */ jsxs("select", {
						name: "topic",
						value: topic,
						onChange: (event) => setTopic(event.target.value),
						children: [/* @__PURE__ */ jsx("option", {
							value: "",
							children: "General enquiry"
						}), practices.map((item) => /* @__PURE__ */ jsx("option", {
							value: item.slug,
							children: item.name
						}, item.slug))]
					})] }),
					/* @__PURE__ */ jsxs("label", { children: ["Brief message", /* @__PURE__ */ jsx("textarea", {
						name: "message",
						rows: 4,
						required: true,
						maxLength: 600,
						"aria-describedby": "enquiry-privacy"
					})] }),
					/* @__PURE__ */ jsx("p", {
						className: "form-note",
						id: "enquiry-privacy",
						children: "Do not include confidential information, identification numbers or documents. An enquiry does not establish an advocate–client relationship."
					}),
					/* @__PURE__ */ jsxs("label", {
						className: "check-label",
						children: [/* @__PURE__ */ jsx("input", {
							type: "checkbox",
							name: "consent",
							required: true
						}), /* @__PURE__ */ jsxs("span", { children: [
							"I have read the ",
							/* @__PURE__ */ jsx("a", {
								href: "/privacy/",
								children: "privacy notice"
							}),
							"."
						] })]
					}),
					/* @__PURE__ */ jsxs("button", {
						type: "submit",
						className: "action action-dark",
						disabled: !ready,
						children: ["Prepare Email", /* @__PURE__ */ jsx(Icon, {
							name: "arrow",
							size: 19
						})]
					}),
					draft && /* @__PURE__ */ jsxs("div", {
						className: "notice draft",
						ref: result,
						tabIndex: -1,
						children: [
							/* @__PURE__ */ jsxs("p", { children: [/* @__PURE__ */ jsx("strong", { children: "Your draft is ready." }), " Open your email app to review it and send it yourself."] }),
							/* @__PURE__ */ jsx(Action, {
								href: draft,
								style: "text",
								icon: "email",
								children: "Open Email Draft"
							}),
							/* @__PURE__ */ jsxs("p", { children: [
								"If no email app opens, email ",
								/* @__PURE__ */ jsx("a", {
									href: emailLink,
									children: firm.email
								}),
								" directly."
							] })
						]
					})
				]
			}),
			/* @__PURE__ */ jsxs("noscript", { children: [
				"To make an enquiry, email ",
				/* @__PURE__ */ jsx("a", {
					href: emailLink,
					children: firm.email
				}),
				" directly."
			] })
		]
	});
}
function Contact() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageIntro, {
		label: "Contact",
		title: "Let’s start with a conversation.",
		text: "If you would like to discuss a matter, contact our Mombasa office by telephone or email."
	}), /* @__PURE__ */ jsx("section", {
		className: "section",
		children: /* @__PURE__ */ jsxs("div", {
			className: "wrap contact-grid",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "contact-details",
				children: [
					/* @__PURE__ */ jsx(Label, { children: "Mombasa office" }),
					/* @__PURE__ */ jsx("h2", { children: "Find us." }),
					/* @__PURE__ */ jsxs("address", { children: [
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Icon, { name: "pin" }), /* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsx("h3", { children: "Office address" }),
							/* @__PURE__ */ jsx("p", { children: firm.address.map((line) => /* @__PURE__ */ jsx("span", { children: line }, line)) }),
							/* @__PURE__ */ jsxs("a", {
								className: "inline-link",
								href: firm.directions,
								children: ["Get Directions ", /* @__PURE__ */ jsx(Icon, {
									name: "diagonal",
									size: 15
								})]
							})
						] })] }),
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Icon, { name: "phone" }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", { children: "Telephone" }), firm.phones.map((phone) => /* @__PURE__ */ jsx("a", {
							href: phone.href,
							children: phone.label
						}, phone.href))] })] }),
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Icon, { name: "email" }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", { children: "Email" }), /* @__PURE__ */ jsx("a", {
							href: emailLink,
							children: firm.email
						})] })] }),
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Icon, { name: "clock" }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", { children: "Office hours" }), /* @__PURE__ */ jsx("p", { children: firm.hours })] })] })
					] })
				]
			}), /* @__PURE__ */ jsx(Enquiry, {})]
		})
	})] });
}
function Legal({ privacy }) {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageIntro, {
		label: "Website Information",
		title: privacy ? "Privacy notice." : "Legal notice."
	}), /* @__PURE__ */ jsx("div", {
		className: "section",
		children: /* @__PURE__ */ jsx("div", {
			className: "article-wrap prose",
			children: privacy ? /* @__PURE__ */ jsxs(Fragment, { children: [
				/* @__PURE__ */ jsx("h2", { children: "What this website collects" }),
				/* @__PURE__ */ jsx("p", { children: "The enquiry tool prepares an email draft on your device. It does not submit your entries to a website database. The site does not enable advertising or analytics scripts." }),
				/* @__PURE__ */ jsx("h2", { children: "When you email the firm" }),
				/* @__PURE__ */ jsx("p", { children: "If you send an email, its content and your contact details are shared with the firm and handled by the relevant email services. Use an initial email only to identify the general nature of the matter and ask how to proceed. Do not include confidential documents or identification numbers." }),
				/* @__PURE__ */ jsx("h2", { children: "Other services" }),
				/* @__PURE__ */ jsx("p", { children: "The hosting provider may process technical connection information to deliver and operate the website. External services, including the mapping service, apply their own privacy terms when you follow a link." }),
				/* @__PURE__ */ jsx("h2", { children: "Questions or requests" }),
				/* @__PURE__ */ jsxs("p", { children: [
					"For questions about personal information or to make a privacy request, contact the firm at ",
					/* @__PURE__ */ jsx("a", {
						href: emailLink,
						children: firm.email
					}),
					"."
				] })
			] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
				/* @__PURE__ */ jsx("h2", { children: "General information only" }),
				/* @__PURE__ */ jsx("p", { children: "The information on this site is general and is not legal advice. It should not be relied on as a substitute for advice from an advocate familiar with the facts of your matter." }),
				/* @__PURE__ */ jsx("h2", { children: "Enquiries and engagement" }),
				/* @__PURE__ */ jsx("p", { children: "Contacting the firm does not establish an advocate–client relationship. The firm will first need to consider whether it can act and agree any terms of engagement. Do not send confidential information until you receive instructions for sharing it." }),
				/* @__PURE__ */ jsx("h2", { children: "Time-sensitive matters" }),
				/* @__PURE__ */ jsx("p", { children: "If a hearing date, filing deadline or other urgent issue applies, do not rely on an email enquiry to protect your position. Telephone the firm or seek independent advice promptly." })
			] })
		})
	})] });
}
function Footer() {
	return /* @__PURE__ */ jsxs("footer", {
		className: "site-footer",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "wrap footer-main",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "footer-brand",
					children: [/* @__PURE__ */ jsx(Brand, {}), /* @__PURE__ */ jsx("p", { children: "Legal advice and representation for individuals, families and businesses in Kenya." })]
				}),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", { children: "Explore" }), navigation.map((item) => /* @__PURE__ */ jsx("a", {
					href: item.href,
					children: item.label
				}, item.href))] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", { children: "Practice Areas" }), practices.map((item) => /* @__PURE__ */ jsx("a", {
					href: practicePath(item.slug),
					children: item.name
				}, item.slug))] }),
				/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx("h2", { children: "Mombasa Office" }),
					/* @__PURE__ */ jsx("address", { children: firm.address.map((line) => /* @__PURE__ */ jsx("span", { children: line }, line)) }),
					/* @__PURE__ */ jsx("a", {
						href: firm.phones[0].href,
						children: firm.phones[0].label
					}),
					/* @__PURE__ */ jsx("a", {
						href: emailLink,
						children: firm.email
					}),
					/* @__PURE__ */ jsxs("a", {
						href: firm.directions,
						children: ["Get Directions ", /* @__PURE__ */ jsx(Icon, {
							name: "diagonal",
							size: 14
						})]
					})
				] })
			]
		}), /* @__PURE__ */ jsxs("div", {
			className: "wrap footer-base",
			children: [/* @__PURE__ */ jsxs("span", { children: [
				"© ",
				(/* @__PURE__ */ new Date()).getFullYear(),
				" ",
				firm.name
			] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("a", {
				href: "/privacy/",
				children: "Privacy Notice"
			}), /* @__PURE__ */ jsx("a", {
				href: "/legal-notice/",
				children: "Legal Notice"
			})] })]
		})]
	});
}
function Page({ path }) {
	switch (path) {
		case "/": return /* @__PURE__ */ jsx(Home, {});
		case "/about-us/": return /* @__PURE__ */ jsx(About, {});
		case "/our-people/": return /* @__PURE__ */ jsx(PeopleIndex, {});
		case "/practice-areas/": return /* @__PURE__ */ jsx(PracticesIndex, {});
		case "/insights/": return /* @__PURE__ */ jsx(InsightsIndex, {});
		case "/contact-us/": return /* @__PURE__ */ jsx(Contact, {});
		case "/privacy/": return /* @__PURE__ */ jsx(Legal, { privacy: true });
		case "/legal-notice/": return /* @__PURE__ */ jsx(Legal, { privacy: false });
	}
	const practice = practices.find((item) => practicePath(item.slug) === path);
	if (practice) return /* @__PURE__ */ jsx(PracticePage, { practice });
	const item = insights.find((item) => insightPath(item.slug) === path);
	if (item) return /* @__PURE__ */ jsx(ArticlePage, { item });
	const person = people.find((item) => personPath(item.slug) === path);
	if (person) return /* @__PURE__ */ jsx(PersonPage, { person });
	return /* @__PURE__ */ jsx(PageIntro, {
		label: "404 / Page not found",
		title: "This page couldn’t be found.",
		text: "The address may have changed. Use the navigation to find what you are looking for.",
		children: /* @__PURE__ */ jsx(Action, {
			href: "/",
			children: "Back to Home"
		})
	});
}
function App({ path = pagePath(window.location.pathname) }) {
	useEffect(() => {
		document.title = pageMeta(path).title;
	}, [path]);
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(Header, { path }),
		/* @__PURE__ */ jsx("main", {
			id: "main",
			tabIndex: -1,
			children: /* @__PURE__ */ jsx(Page, { path })
		}),
		/* @__PURE__ */ jsx(Footer, {})
	] });
}
// src/entry-static.tsx
function renderPage(path) {
	return renderToString(/* @__PURE__ */ jsx(App, { path }));
}
export { firm, legacyRedirects, pageMeta, pages, renderPage };
