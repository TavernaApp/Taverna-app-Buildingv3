// MyMapScreen.js
import React, {useEffect, useState} from 'react';
import {View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import StarRating from '../components/StarRating';
import styles from '../css/styles';
import Icon from 'react-native-vector-icons/FontAwesome';
import {useSelector, useDispatch} from 'react-redux';
import {setSelectedBar} from '../reducers/anotherReducer';
import {getFollowingRecentVisits, attachToken} from '../api';

const fallbackImage = require('../assets/images/Rectangle-1206.png');

const FromFriends = ({navigation}) => {
  const {userData} = useSelector(state => state.user);
  const dispatch = useDispatch();

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    attachToken(userData?.token);
  }, [userData?.token]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await getFollowingRecentVisits();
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

  const handleGoBack = () => {
    navigation.goBack(); // Navigate back to the previous screen
  };

  const handlePress = bar => {
    dispatch(setSelectedBar(bar));
    navigation.navigate('HomeBarDetails');
  };

  const renderItem = ({item}) => (
    <TouchableOpacity style={styles.containerRecentActivity} onPress={() => handlePress(item)}>
      <View style={styles.imageRecentActivity}>
        <Image
          source={item.photoUrl ? {uri: item.photoUrl} : fallbackImage}
          style={styles.imageResizeRecentActivity}
        />
      </View>
      <Text style={styles.nameRecentActivity}>{item.name}</Text>
      {item.rating && <StarRating rating={item.rating} />}
    </TouchableOpacity>
  );

  return (
    <LinearGradient
    colors={['#312537', '#7440AE',"#7A4BAB"]} style={{ flex: 1 }}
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
   From Friends</Text>
</TouchableOpacity>
</View>
      {loading ? (
        <ActivityIndicator size="large" color="#fff" style={{marginTop: 40}} />
      ) : (
        <FlatList
          data={data}
          renderItem={renderItem}
          keyExtractor={item => item.id?.toString()}
          numColumns={3}
          contentContainerStyle={styles.contentContainerStyleRecentActivity}
        />
      )}
    </View>
  </LinearGradient>
  );
};

export default FromFriends;
