 const locations = [
      {
        location: "London",
        latitude: 51.5073219,
        longitude: -0.1276474,
    },
    {
        location: "Kolkata",
        latitude: 22.5726723,
        longitude: 88.3638815,
    },
    {
        location: "Dhaka",
        latitude: 23.777176,
        longitude: 90.399452,
    },
    {
        location: "Singapore",
        latitude: 1.2899175,
        longitude: 103.8519072,
    },
    {
        location: "New York",
        latitude: 40.7127281,
        longitude: -74.0060152,
    },
    {
        location: "Toronto",
        latitude: 43.6534817,
        longitude: -79.3839347,
    },

    // more Bangladesh districts:
    {
        location: "Faridpur",
        latitude: 23.6070822,
        longitude: 89.8429406,
    },
    {
        location: "Gazipur",
        latitude: 24.0022858,
        longitude: 90.4264283,
    },
    {
        location: "Gopalganj",
        latitude: 23.0050857,
        longitude: 89.8266059,
    },
    {
        location: "Jamalpur",
        latitude: 24.937533,
        longitude: 89.937775,
    },
    {
        location: "Kishoreganj",
        latitude: 24.444937,
        longitude: 90.776575,
    },
    {
        location: "Madaripur",
        latitude: 23.2393346,
        longitude: 90.1896804,
    },
    {
        location: "Manikganj",
        latitude: 23.8644,
        longitude: 90.0047,
    },
    {
        location: "Munshiganj",
        latitude: 23.5422,
        longitude: 90.5305,
    },
    {
        location: "Mymensingh",
        latitude: 24.7471,
        longitude: 90.4203,
    },
    {
        location: "Narayanganj",
        latitude: 23.63366,
        longitude: 90.496482,
    },
    {
        location: "Narsingdi",
        latitude: 24.134378,
        longitude: 90.7860057,
    },
    {
        location: "Netrokona",
        latitude: 24.8103284,
        longitude: 90.8656415,
    },
    {
        location: "Rajbari",
        latitude: 23.715134,
        longitude: 89.5874819,
    },
    {
        location: "Shariatpur",
        latitude: 23.2423214,
        longitude: 90.4347711,
    },
    {
        location: "Sherpur",
        latitude: 25.0746235,
        longitude: 90.1494904,
    },
    {
        location: "Jhenaidah",
        latitude: 23.633841,
        longitude: 89.066856,
    },
    {
        location: "Nilphamari",
        latitude: 25.931794,
        longitude: 88.856006,
    },
    {
        location: "Panchagarh",
        latitude: 26.3411,
        longitude: 88.5541606,
    },
    {
        location: "Rangpur",
        latitude: 25.7558096,
        longitude: 89.244462,
    },
    {
        location: "Thakurgaon",
        latitude: 26.0336945,
        longitude: 88.4616834,
    },
    {
        location: "Barguna",
        latitude: 22.0953,
        longitude: 90.1121,
    },
    {
        location: "Barishal",
        latitude: 22.7010,
        longitude: 90.3535,
    },
    {
        location: "Bhola",
        latitude: 22.685923,
        longitude: 90.648179,
    },
    {
        location: "Jhalokati",
        latitude: 22.6406,
        longitude: 90.1987,
    },
    {
        location: "Patuakhali",
        latitude: 22.3596316,
        longitude: 90.3298712,
    },
    {
        location: "Bandarban",
        latitude: 22.1953275,
        longitude: 92.2183773,
    },
    {
        location: "Brahmanbaria",
        latitude: 23.9570904,
        longitude: 91.1119286,
    },
    {
        location: "Chandpur",
        latitude: 23.2332585,
        longitude: 90.6712912,
    },
    {
        location: "Chattogram",
        latitude: 22.335109,
        longitude: 91.834073,
    },
    {
        location: "Cumilla",
        latitude: 23.4682747,
        longitude: 91.1788135,
    },
    {
        location: "Feni",
        latitude: 23.023231,
        longitude: 91.3840844,
    },
    {
        location: "Khagrachari",
        latitude: 23.119285,
        longitude: 91.984663,
    },
    {
        location: "Lakshmipur",
        latitude: 22.942477,
        longitude: 90.841184,
    },
    {
        location: "Noakhali",
        latitude: 22.869563,
        longitude: 91.099398,
    },
    {
        location: "Habiganj",
        latitude: 24.374945,
        longitude: 91.41553,
    },
    {
        location: "Maulvibazar",
        latitude: 24.482934,
        longitude: 91.777417,
    },
    {
        location: "Sunamganj",
        latitude: 25.0658042,
        longitude: 91.3950115,
    },
    {
        location: "Sylhet",
        latitude: 24.8897956,
        longitude: 91.8697894,
    },
    {
        location: "Bagerhat",
        latitude: 22.651568,
        longitude: 89.785938,
    },
    {
        location: "Chuadanga",
        latitude: 23.6401961,
        longitude: 88.841841,
    },
    {
        location: "Jashore",
        latitude: 23.16643,
        longitude: 89.2081126,
    },
    {
        location: "Khulna",
        latitude: 22.815774,
        longitude: 89.568679,
    },
    {
        location: "Kushtia",
        latitude: 23.901258,
        longitude: 89.120482,
    },
    {
        location: "Magura",
        latitude: 23.487337,
        longitude: 89.419956,
    },
    {
        location: "Meherpur",
        latitude: 23.762213,
        longitude: 88.631821,
    },
    {
        location: "Narail",
        latitude: 23.172534,
        longitude: 89.512672,
    }
];



const getLocations = () => {
  return locations
};

const getLocationByName = (location) => {
  if (!locations) return null;
  const filtered = locations.filter(item => item.location === location);

  if (filtered.length > 0) {
    return filtered[0];
  }else{
    const defaultLocation = {
      location: '',
      latitude: 0,
      longitude:0
    }
    return defaultLocation;
  }
};


export {
    getLocations,
    getLocationByName
}