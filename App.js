  import React, { useState, useEffect } from 'react';
  import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';
  import Icon from 'react-native-vector-icons/FontAwesome';

  const App = () => {
      const [darkMode, setDarkMode] = useState(false);
      const [cart, setCart] = useState([]);
      const [currentSlide, setCurrentSlide] = useState(0);
      const testimonials = [
          { id: 1, text: 'Great products!' },
          { id: 2, text: 'Excellent service!' },
          { id: 3, text: 'Fast shipping!' },
      ];

      const toggleDarkMode = () => {
          setDarkMode(!darkMode);
      };

      const addToCart = (item) => {
          setCart([...cart, item]);
      };

      const handleSubmit = (email) => {
          
      };

      useEffect(() => {
          const interval = setInterval(() => {
              // Update countdown or any other logic here
          }, 1000);
          return () => clearInterval(interval);
      }, []);

      return (
          <View style={[styles.container, darkMode && styles.darkMode]}>
              <View style={styles.header}>
                  <Text style={styles.logo}>Clothes Man</Text>
                  <TouchableOpacity onPress={toggleDarkMode}>
                      <Icon name="moon-o" size={20} color={darkMode ? '#f8e1b7' : '#6f4e37'} />
                  </TouchableOpacity>
              </View>

              <ScrollView>
                  <View style={styles.searchBox}>
                      <TextInput placeholder="Search..." style={styles.searchInput} />
                      <Icon name="search" size={20} style={styles.searchIcon} />
                  </View>

                  <View style={styles.testimonialSlider}>
                      {testimonials.map((testimonial, index) => (
                          <View key={testimonial.id} style={[styles.testimonialCard, currentSlide === index && styles.activeSlide]}>
                              <Text>{testimonial.text}</Text>
                          </View>
                      ))}
                      <View style={styles.sliderControls}>
                          <TouchableOpacity onPress={() => setCurrentSlide(currentSlide > 0 ? currentSlide - 1 : 0)}>
                              <Icon name="chevron-left" size={20} />
                          </TouchableOpacity>
                          <TouchableOpacity onPress={() => setCurrentSlide(currentSlide < testimonials.length - 1 ? currentSlide + 1 : testimonials.length - 1)}>
                              <Icon name="chevron-right" size={20} />
                          </TouchableOpacity>
                      </View>
                  </View>

                  <View style={styles.newsletter}>
                      <TextInput placeholder="Email" style={styles.newsletterInput} />
                      <TouchableOpacity onPress={() => handleSubmit('example@example.com')}>
                          <Text style={styles.subscribeButton}>Subscribe</Text>
                      </TouchableOpacity>
                  </View>
              </ScrollView>
          </View>
      );
  };

  const styles = StyleSheet.create({
      container: {
          flex: 1,
          backgroundColor: '#ffffff',
          padding: 20,
      },
      darkMode: {
          backgroundColor: '#1a1a1a',
          color: '#f8e1b7',
      },
      header: {
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingVertical: 15,
      },
      logo: {
          fontSize: 24,
          fontWeight: '700',
          color: '#6f4e37',
      },
      searchBox: {
          position: 'relative',
          marginVertical: 20,
      },
      searchInput: {
          borderWidth: 1,
          borderColor: '#ccc',
          borderRadius: 25,
          padding: 10,
          paddingLeft: 40,
      },
      searchIcon: {
          position: 'absolute',
          left: 10,
          top: 10,
      },
      testimonialSlider: {
          marginVertical: 20,
      },
      testimonialCard: {
          display: 'none',
          backgroundColor: '#f5f5f5',
          padding: 20,
          borderRadius: 10,
      },
      activeSlide: {
          display: 'flex',
      },
      sliderControls: {
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: 10,
      },
      newsletter: {
          flexDirection: 'row',
          alignItems: 'center',
          marginVertical: 20,
      },
      newsletterInput: {
          flex: 1,
          borderWidth: 1,
          borderColor: '#ccc',
          borderRadius: 25,
          padding: 10,
      },
      subscribeButton: {
          marginLeft: 10,
          backgroundColor: '#6f4e37',
          color: '#ffffff',
          padding: 10,
          borderRadius: 25,
      },
  });

  export default App;