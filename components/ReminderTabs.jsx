<AppHeader
  title=""  // Set to empty string to remove the middle title
  leftActions={[
    {
      onPress: () => router.push("/goals"),
      icon: <Text style={{ color: '#fff', fontSize: 16, fontWeight: 'bold' }}>My Reminders</Text>
    }
  ]}
/>