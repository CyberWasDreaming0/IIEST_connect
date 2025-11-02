import type { Location } from "./db"

export const campusLocations: Location[] = [
  {
    name: "First Gate",
    description: "The main and ceremonial entrance to the IIEST Shibpur campus, located on the Botanical Garden Road.",
    googleMapsLink:
      "https://www.google.com/maps/place/IIEST+First+Gate/@22.5574656,88.3042874,855m/data=!3m1!1e3!4m6!3m5!1s0x3a0279bbcee011eb:0x6e3a5b89b7f7aeb3!8m2!3d22.5574656!4d88.3068623!16s%2Fg%2F11sc_nbz0q?entry=ttu&g_ep=EgoyMDI1MTAyOS4yIKXMDSoASAFQAw%3D%3D",
  },
  {
    name: "Main Academic Building",
    description:
      "A large, historic, four-storey complex that is the core academic center. Houses most engineering departments.",
    googleMapsLink:
      "https://www.google.com/maps/place/Main+Academic+Building/@22.5548769,88.2888069,3420m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3a0279c919c522c7:0x7ed0cbda59fa770b!8m2!3d22.554878!4d88.3072609!16s%2Fg%2F11c6rh6s66?entry=ttu&g_ep=EgoyMDI1MTAyOS4yIKXMDSoASAFQAw%3D%3D",
  },
  {
    name: "Ramanujan Central Library",
    description:
      "The institute's primary library. One of the oldest and largest technical libraries in South-East Asia.",
    googleMapsLink:
      "https://www.google.com/maps/place/Ramanujan+Central+Library/@22.5548616,88.306287,855m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3a0279c92f22dcc1:0xbc18bbf8a34ddb9f!8m2!3d22.5548616!4d88.3088619!16s%2Fg%2F1264qhfg4?entry=ttu&g_ep=EgoyMDI1MTAyOS4yIKXMDSoASAFQAw%3D%3D",
  },
  {
    name: "Clock Tower",
    description:
      "A majestic and historic landmark at the heart of the campus, symbolizing the institute's legacy since 1856.",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=IIEST+Shibpur+Clock+Tower",
  },
  {
    name: "Lecture Hall Complex",
    description: "A modern, dedicated complex containing multiple large lecture halls for classes and guest lectures.",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=IIEST+Shibpur+Lecture+Hall+Complex",
  },
  {
    name: "Oval",
    description: "The large, main open sports ground used for cricket, football, athletic meets, and cultural events.",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=The+Oval+Ground+IIEST+Shibpur",
  },
  {
    name: "Hospital",
    description: "The on-campus Health Services facility providing medical care and 24-hour ambulance service.",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=IIEST+Shibpur+Hospital+Health+Services",
  },
  {
    name: "Workshop Complex",
    description:
      "Extensive workshop facility offering hands-on training in Carpentry, Foundry, Welding, and Machining.",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=IIEST+Shibpur+Workshop+Complex",
  },
  {
    name: "Gymnasium",
    description: "The central Gymnasium providing fitness equipment and facilities exclusively for students.",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=IIEST+Shibpur+Gymnasium",
  },
  {
    name: "Lords Hostel",
    description: "One of the large and well-known boys' halls of residence on the campus.",
    googleMapsLink:
      "https://www.google.com/maps/place/Lord%27s+Ground,+IIEST,+Shibpur/@22.5559004,88.3056902,855m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3a0279c940f3d62f:0xbe8edf50b987a705!8m2!3d22.5559004!4d88.3082651!16s%2Fg%2F11b807ggs6?entry=ttu&g_ep=EgoyMDI1MTAyOS4yIKXMDSoASAFQAw%3D%3D",
  },
]

export function searchClassroom(query: string): string {
  const code = query.toUpperCase().trim()

  // U6xx → SNT Building, Floor: 6 → 5th floor
  if (code.match(/^U(\d)(\d{2})$/)) {
    const floorNum = Number.parseInt(code[1])
    const floor = floorNum > 0 ? `${floorNum - 1}th floor` : "Ground floor"
    return `Building: SNT Building, Floor: ${floor}`
  }

  // L101, L102 → Lecture Hall Complex
  if (code.match(/^L\d+$/)) {
    return "Building: Lecture Hall Complex"
  }

  // Department search
  const departments: Record<string, string> = {
    CSE: "Computer Science and Technology",
    IT: "Information Technology",
    ECE: "Electronics and Telecommunication Engineering",
    ME: "Mechanical Engineering",
    CIVIL: "Civil Engineering",
    EE: "Electrical Engineering",
    AEROSPACE: "Aerospace Engineering and Applied Mechanics",
    MME: "Metallurgy and Materials Engineering",
    MINING: "Mining Engineering",
    ARCH: "Architecture and Planning",
  }

  for (const [key, dept] of Object.entries(departments)) {
    if (code.includes(key) || code.includes(dept.toUpperCase())) {
      return `Department: ${dept}`
    }
  }

  return "Classroom not found. Try format like U613 or L101"
}
