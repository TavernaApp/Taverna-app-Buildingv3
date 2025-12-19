import React, {useEffect, useState} from 'react';
import {View, Text, Image, TouchableOpacity, ActivityIndicator} from 'react-native';
import GradientBackground from './GradientBackground';
import {useNavigation} from '@react-navigation/native';
import {useSelector, useDispatch} from 'react-redux';
import {setSelectedBar} from '../reducers/anotherReducer';
import {getRecentVisits, attachToken} from '../api';

const SwiperComponents = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {userData} = useSelector(state => state.user); // assumes userReducer is combined as user

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Attach token for all api requests
  useEffect(() => {
    attachToken(userData?.token);
  }, [userData?.token]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await getRecentVisits();
        setItems(response.data || []);
      } catch (e) {
        setItems([]);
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

  const handlePress = bar => {
    dispatch(setSelectedBar(bar));
    navigation.navigate('HomeBarDetails');
  };

  const renderItem = bar => (
    <TouchableOpacity key={bar.id} onPress={() => handlePress(bar)}>
      <View style={{flex: 1}}>
        {bar.photoUrl ? (
          <Image
            source={{uri: bar.photoUrl}}
            style={{width: '100%', height: 200}}
            resizeMode="cover"
          />
        ) : (
          <Image
            source={require('../assets/images/Group-602.png')}
            style={{width: '100%', height: 200}}
            resizeMode="cover"
          />
        )}
        <View style={{padding: 10}}>
          <Text>{bar.name}</Text>
          {bar.rating && <Text>Rating: {bar.rating.toFixed(1)}</Text>}
        </View>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <GradientBackground>
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      </GradientBackground>
    );
  }

  return (
    <GradientBackground>
      <View style={{flex: 1}}>
        {items.length === 0 ? (
          <Text style={{textAlign: 'center', marginTop: 20, color: '#fff'}}>
            No recent visits found.
          </Text>
        ) : (
          items.map(renderItem)
        )}
      </View>
    </GradientBackground>
  );
};

export default SwiperComponents;
