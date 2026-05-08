const blog = {
  name: 'Sam Notes',
  image:
    'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=500&q=80',
  about:
    'Welcome to my personal blog where I share notes on coding, design habits, and what I learn each week.',
  posts: [
    {
      id: 1,
      title: 'How I Plan A New React Project',
      date: 'May 3, 2026',
      preview:
        'Before writing components, I sketch a component tree and list which props each child needs from the parent.',
    },
    {
      id: 2,
      title: 'Three CSS Habits That Save Me Time',
      date: 'May 1, 2026',
      preview:
        'Using consistent spacing scales, reusable utility classes, and clear variable names keeps styles manageable.',
    },
    {
      id: 3,
      title: 'Debugging Props Without Guessing',
      date: 'April 27, 2026',
      preview:
        'When UI looks wrong, I inspect props at each level and verify data shape before changing component code.',
    },
  ],
}

export default blog
