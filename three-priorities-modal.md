# Figma Instructions — Three Priorities “Learn More” Modal Overlays

Create three modal / overlay experiences connected to the existing **Learn More** buttons in the **Three Priorities** section of the website.

The website should remain a **single continuous-scroll page**. Do not create standalone pages for these priorities.

## Modal Behaviour

Each of the three **Learn More** buttons should open a large modal overlay containing more detailed information about that priority.

Use the following interaction:

* Clicking **Learn More** opens the appropriate modal.
* The modal should appear centred over the existing page.
* Dim the website behind the modal with a semi-transparent dark overlay.
* The underlying page should remain visible but inactive while the modal is open.
* Include a clearly visible **X close icon** in the upper-right corner of the modal.
* Clicking the X, clicking outside the modal, or pressing Escape should close the modal.
* When the modal closes, return the visitor to the same location on the page.
* Do not navigate to another page or change the visitor's scroll position.
* On mobile, the modal can become nearly full-screen and should scroll vertically if required.
* Keep the treatment consistent across all three priorities.

## Modal Design

Use the existing campaign website typography, colours and visual language.

Each modal should include:

**Priority label / number**
**Main priority title**
Short introductory paragraph
**Areas of Focus** heading
4–5 focus areas, each with a short heading and supporting description
Short closing statement

The modal should feel substantial but easy to scan. Avoid making it look like a long policy document.

---

# MODAL 1

## PRIORITY ONE

# Plan for Growth

Collingwood is going to grow. The question is how we ensure that growth strengthens the community we already have while creating new opportunities for the people who will call Collingwood home in the future.

Growth needs to be coordinated with infrastructure, transportation, municipal services and community amenities. Planning ahead gives us the opportunity to shape growth rather than simply respond to it.

## Areas of Focus

### Infrastructure That Keeps Pace

Roads, water, wastewater and other municipal infrastructure need to be planned alongside new development so that our community has the capacity it needs as Collingwood grows.

### More Housing Choices

We need a broader range of housing options for young people, families, workers and older residents who want to remain in Collingwood as their needs change.

### Transportation and Connectivity

Growth should support a transportation network that works for drivers, pedestrians and cyclists, with better connections between neighbourhoods, employment areas, recreation and the downtown.

### Complete Neighbourhoods

New neighbourhoods should be planned as communities, with access to parks, trails, services, recreation and everyday needs.

### Long-Term Planning

Major infrastructure and community investments should anticipate where Collingwood will be in 10, 20 and 30 years — not simply respond to the pressures we face today.

**Closing statement:**

By planning ahead, we can make growth work for Collingwood and build the infrastructure, neighbourhoods and services our community will need for the future.

---

# MODAL 2

## PRIORITY TWO

# Build a Stronger Local Economy

A strong community needs a strong local economy.

As Collingwood grows, we have an opportunity to attract new businesses, investment and employment while strengthening the businesses that are already here.

Growing our commercial and employment base can create more opportunities for residents and help build a broader municipal tax base to support the services and infrastructure our community needs.

## Areas of Focus

### Attract Business and Investment

Create an environment that makes Collingwood an attractive place for businesses and entrepreneurs to invest, grow and create jobs.

### Grow the Commercial Tax Base

Residential growth should be accompanied by commercial and employment growth so that the cost of municipal services is supported by a broader tax base.

### Support Local Business

Work with local businesses and entrepreneurs to reduce unnecessary barriers, encourage investment and help create conditions for long-term success.

### Build on Collingwood's Strengths

Use Collingwood's existing advantages — including tourism, recreation, health services, Georgian Bay, our historic downtown and regional location — to create new economic opportunities.

### Make Better Use of Strategic Assets

Municipal lands, infrastructure and other community assets should be considered strategically for their ability to support economic development and long-term community objectives.

**Closing statement:**

A stronger local economy means more opportunity, more investment and a broader tax base to help support Collingwood's future.

---

# MODAL 3

## PRIORITY THREE

# Invest in a Strong Community

Growth and economic development should ultimately improve quality of life.

As Collingwood changes, we need to continue investing in the facilities, public spaces and services that make this a great place to live while ensuring those investments are financially responsible and deliver long-term value.

## Areas of Focus

### Recreation and Community Facilities

Plan recreation and community facilities around both current needs and future population growth, with investments that provide meaningful value to residents.

### Parks, Trails and Public Spaces

Continue building a connected network of parks, trails, waterfront spaces and public areas that support active living and bring people together.

### A Vibrant Downtown and Waterfront

Protect and strengthen the places that make Collingwood distinctive while creating opportunities for more activity, investment and year-round use.

### Services for a Growing Community

Municipal services should evolve as the community grows, with thoughtful planning around changing demographics and community needs.

### Responsible Investment

Major municipal spending should have clear objectives, realistic long-term operating costs and measurable benefits for the community.

**Closing statement:**

Our goal should be a growing community that remains connected, active, welcoming and financially sustainable.

---

# Interaction Details for Figma Prototype

Create three separate overlay frames:

* **Modal — Plan for Growth**
* **Modal — Stronger Local Economy**
* **Modal — Strong Community**

Connect each existing **Learn More** button to its corresponding overlay using:

**On Click → Open Overlay**

Recommended prototype settings:

* Position: Centre
* Background behind overlay: Dimmed
* Close when clicking outside: Yes
* Close icon: Yes
* Animation: Dissolve or subtle Move In
* Animation duration: approximately 200–300 ms

For the close icon:

**On Click → Close Overlay**

On desktop, the modal should occupy approximately **70–80% of the browser width**, with a comfortable maximum reading width so the text does not become too wide.

On mobile, use a near full-screen modal with generous padding and vertical scrolling.

## Visual Hierarchy

Inside each modal:

1. Small priority label
2. Large title
3. Introductory paragraph
4. Areas of Focus heading
5. Focus areas presented as cards, rows or clearly separated text blocks
6. Closing statement with slightly stronger visual emphasis
7. Close control

Keep the focus areas visually lighter than the main title so the modal remains easy to scan.

The three modals should share exactly the same layout and component structure. Only the content changes.
