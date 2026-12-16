export const CONFIG = {
  location: {
    name: 'Palmerston North, NZ',
    latitude: -40.3523,
    longitude: 175.6082
  },
  intervals: {
    clockMs: 1000,
    weatherMs: 30 * 60 * 1000 // 30 minutes
  },
  nightMode: {
    startHour: 22,
    endHour: 6
  },
  defaultPlaylists: [
    { name: 'Morning Coffee Jazz', uri: 'https://open.spotify.com/playlist/37i9dQZF1DX4wta20PHgwo' },
    { name: 'Peaceful Piano', uri: 'https://open.spotify.com/playlist/37i9dQZF1DX4sWSpwq3LiO' },
    { name: 'Chill Lofi Beats', uri: 'https://open.spotify.com/playlist/37i9dQZF1DWWQRwui0ExPn' },
    { name: 'Evening Acoustic', uri: 'https://open.spotify.com/playlist/37i9dQZF1DX4E3UdUs7fUx' }
  ]
};
