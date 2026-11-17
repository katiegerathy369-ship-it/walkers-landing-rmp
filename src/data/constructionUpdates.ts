/**
 * Construction updates timeline, oldest first.
 *
 * TO ADD A MONTH: copy the last entry, paste it at the end of UPDATES and edit it.
 *  - Put the video in /public/videos/updates/ and photos in /public/images/construction/
 *  - The newest entry is automatically marked "Latest".
 *  - Brand names (Austplan, Wind & Water Homes) are protected from Google Translate automatically.
 */
export type MilestoneStatus = 'done' | 'next' | 'todo';
export type MonthlyUpdate = {
  id: string; // yyyy-mm, used as the #anchor
  label: string;
  short: string;
  year: string;
  summary: string;
  milestones: { status: MilestoneStatus; badge: string; title: string; text: string }[];
  video?: { src: string; label: string; title: string; poster?: string };
  photoLabel: string;
  photos: { src: string; alt: string; caption: string }[];
};

export const UPDATES_INTRO = "This page is our running record of construction progress at Walker's Landing. Each month we add new site photos and video so you can follow the build from streets and utilities through to completed townhomes.";
export const UPDATES_DISCLAIMER = "Photographs and video are taken on site and shown for progress-update purposes only. Construction sequencing and timelines are subject to weather, permitting and contractor scheduling. This page is updated monthly as new material becomes available.";

export const UPDATES: MonthlyUpdate[] = [
  {
    "id": "2026-09",
    "label": "September 2026",
    "short": "SEP",
    "year": "2026",
    "summary": "Streets and underground utilities are complete. Electrical conduit is being installed next, ahead of the concrete foundation slabs, which are followed by vertical construction of the townhomes.",
    "milestones": [
      {
        "status": "done" as MilestoneStatus,
        "badge": "Complete",
        "title": "Streets Formed",
        "text": "Curb & gutter poured, stone road base laid."
      },
      {
        "status": "done" as MilestoneStatus,
        "badge": "Complete",
        "title": "Utilities In",
        "text": "Water, sewer & stormwater drainage installed."
      },
      {
        "status": "next" as MilestoneStatus,
        "badge": "Up Next",
        "title": "Electrical Conduit",
        "text": "Installed across the site ahead of the slab pours."
      },
      {
        "status": "todo" as MilestoneStatus,
        "badge": "Then",
        "title": "Concrete Slabs",
        "text": "Foundation slabs poured on the graded pads."
      },
      {
        "status": "todo" as MilestoneStatus,
        "badge": "Then",
        "title": "Vertical Construction",
        "text": "Framing and build-out of the townhomes."
      }
    ],
    "video": {
      "src": "/videos/updates/2026-09-cement-slabs-update.mp4",
      "label": "September 1: Cement Slabs Update",
      "title": "Walker's Landing, September 1 Cement Slabs Update"
    },
    "photoLabel": "Site Photos, Late August / September 2026",
    "photos": [
      {
        "src": "/images/construction/03-entrance-signage-curb.jpeg",
        "alt": "Walker's Landing community entrance on Hickory Street with Wind & Water Homes project sign and newly poured curbing",
        "caption": "Community entrance off Hickory Street, with Wind & Water Homes project signage up and curb and gutter poured along the new road."
      },
      {
        "src": "/images/construction/04-streets-curb-and-gutter.jpeg",
        "alt": "Internal street at Walker's Landing with curb and gutter poured on both sides and roadway subgrade prepared",
        "caption": "Internal streets taking shape, with curb and gutter poured both sides and the roadway prepared for paving."
      },
      {
        "src": "/images/construction/02-road-base-stone.jpeg",
        "alt": "Compacted stone road base through a Walker's Landing cul-de-sac with formed concrete landscape islands",
        "caption": "Compacted stone road base through the cul-de-sac, with concrete curbing and landscape islands formed."
      },
      {
        "src": "/images/construction/09-cul-de-sac-stone-base.jpeg",
        "alt": "Completed cul-de-sac bulb at Walker's Landing with curbing and aggregate base",
        "caption": "A cul-de-sac bulb complete with curbing and aggregate base while crews finish the surrounding lots."
      },
      {
        "src": "/images/construction/08-road-base-and-building-pads.jpeg",
        "alt": "Wide view of Walker's Landing showing stone-based streets, formed islands and graded building pads with equipment on site",
        "caption": "Wide view: stone-based streets, formed islands and individual building pads staked and graded, ready for foundations."
      },
      {
        "src": "/images/construction/06-lots-graded-utilities.jpeg",
        "alt": "Graded lots at Walker's Landing with utility works, a power pole and construction equipment",
        "caption": "Lots graded and utilities trenched in, with power, water and sewer services being brought through the site."
      },
      {
        "src": "/images/construction/07-sidewalks-street-frontage.jpeg",
        "alt": "Concrete sidewalks poured along the street frontage at Walker's Landing with perimeter landscaping",
        "caption": "Concrete sidewalks poured along the street frontage, with perimeter landscaping and site signage in place."
      },
      {
        "src": "/images/construction/05-stormwater-detention-pond.jpeg",
        "alt": "Stormwater detention pond at Walker's Landing with concrete flared-end outfall structure installed",
        "caption": "Stormwater detention pond with concrete outfall structure installed. Site drainage infrastructure is complete."
      },
      {
        "src": "/images/construction/01-pond-graded-embankment.jpeg",
        "alt": "Detention pond and graded embankment at Walker's Landing bordered by established homes and mature trees",
        "caption": "Graded pond embankments backing onto an established neighbourhood of homes and mature trees: a true infill location."
      }
    ]
  }
];
