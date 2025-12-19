import React, {useEffect, useState} from 'react';
import {View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import StarRating from '../components/StarRating';
import styles from '../css/styles';
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/FontAwesome';
import {useSelector, useDispatch} from 'react-redux';
import {setSelectedBar} from '../reducers/anotherReducer';
import {getRecentVisits, attachToken} from '../api';

const fallbackImage = require('../assets/images/Rectangle-1206.png');

const RecentActivity = ({navigation}) => {
  const {navigate} = useNavigation();
  const dispatch = useDispatch();
  const {userData} = useSelector(state => state.user);

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // attach token once
  useEffect(() => {
    attachToken(userData?.token);
  }, [userData?.token]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await getRecentVisits();
        setData(response.data || []);
      } catch (e) {
        setData([]);
      } finally {
        setLoading(false);
      }
    };
    if (userData?.token) {
      fetchData();
    } else {
      setLoading(false);
    }
  }, [userData?.token]);

  const handleImagePress = (item) => {
    dispatch(setSelectedBar(item));
    navigate('HomeBarDetails');
  };
  const handleGoBack = () => {
    navigation.goBack(); // Navigate back to the previous screen
  };
  // Render item function for FlatList
  const renderItem = ({ item }) => {
    return (

      <TouchableOpacity style={styles.containerRecentActivity}
      onPress={() => handleImagePress(item)}>

        <View style={styles.containerRecentActivity}>

          <View style={styles.imageRecentActivity}>
          <Image
            source={item.imageUri || fallbackImage}
            style={styles.imageResizeRecentActivity}
            onError={(error) => console.error("Error loading image:", error)}

          />
          </View>
          <Text style={styles.nameRecentActivity}>{item.name}</Text>
          <StarRating rating={item.rating} />

          <Text style={styles.priceRecentActivity}>{item.price}</Text>

        </View>
        </TouchableOpacity>

    );
  };

  if (loading) {
    return (
      <LinearGradient colors={['#312537', '#7440AE', '#7A4BAB']} style={{flex: 1}}>
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      </LinearGradient>
    );
  }

  return (
    // #7A4BAB
    <LinearGradient
      colors={['#312537',
      '#7440AE',
      '#7A4BAB'
    ]} style={{ flex: 1 }}
      start={{ x: 1, y: 1 }}
      end={{ x: 1, y: 1 }}
      >

      <View
        style={styles.FlatListRecentActivity}>

        <View style={styles.topBarButtonRecentActivity}>

          <TouchableOpacity onPress={handleGoBack}>
            <Text style={styles.imageBackArrowRecentActivity}>
              {/* {'<'} */}
                          <Icon name="chevron-left" size={18} color="white" />

              </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleGoBack}
            style={styles.topBarButtonAlignmentRecentActivity}>
            <Text style={styles.topBarButtonTextRecentActivity}>
              Recent Activity</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={data}
          // renderItem={({ item, index }) => renderItem({ item, index, dataLength: data.length })}
          renderItem={renderItem}
          keyExtractor={item => item.id?.toString()}
          numColumns={3} // Display 4 items per row
          contentContainerStyle={styles.contentContainerStyleRecentActivity}
        />
      </View>
    </LinearGradient>
  );
};

export default RecentActivity;
