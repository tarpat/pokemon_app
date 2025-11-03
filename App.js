import React, { Component, useState, useEffect} from 'react';
import { AppRegistry, PermissionsAndroid, Platform, Text, View, StyleSheet, Image, TextInput, ImageBackground, TouchableHighlight, Dimensions, ScrollView, Linking  } from 'react-native';
import Constants from 'expo-constants';

let deviceHeight = Dimensions.get('window').height;
let deviceWidth = Dimensions.get('window').width;

export default class App extends Component {
    state = {
      url: "https://pokeapi.co/api/v2/pokemon-species/?limit=20000",
      official_url: "https://www.pokemon.com/us/pokedex/",
      data: [],
      results: [],
      pokemon_urls: [],
      final_urls: [],
      pokemon_sprites: [],
      pokemon_indices: [],
      loadingScreen: 'block',
      pokemonListScreen: 'none',
      specificPokemonScreen: 'none',
      abilities: [{
      "ability": {
        "name": "overgrow",
        "url": "https://pokeapi.co/api/v2/ability/65/"
      },
      "is_hidden": false,
      "slot": 1
    },],
      selectedPokemon: 1,
    }

    handleLoading = () => this.setState(state => ({
      loadingScreen: 'block',
      pokemonListScreen: 'none',
    }));
    
    handleSpecificPokemon = () => this.setState(state => ({
      loadingScreen: 'none',
      pokemonListScreen: 'none',
      specificPokemonScreen: 'block',
    }));
    
    handlePokemonList = () => this.setState(state => ({
      loadingScreen: 'none',
      specificPokemonScreen: 'none',
      pokemonListScreen: 'block',
    }));

    update = () => {
      this.getData()
    }

    loadSpecificScreen = (url_num) => {
      this.setState({
        selectedPokemon: url_num,
      }, () => {
        fetch(this.state.final_urls[url_num])
      .then((resp) => resp.json())
      .then((json) => this.setState(state => ({
        abilities: json.abilities,
        name: json.forms[0].name,
      }), () => {
        this.handleSpecificPokemon()
      }))
      .catch((error) => this.setState(state => ({
        data: error,
      })))
      })
      
    }

    getData = () => {
      this.setState({
        pokemon_urls: [],
        final_urls:[],
        pokemon_sprites:[]
      }, () => {
        fetch(this.state.url)
        .then((resp) => resp.json())
        .then((json) => {
            this.setState(state => ({
              results: json.results,
            }), () => {
              this.state.results.reverse().map((pokemon) => (
                this.setState((prevState) => ({
                  pokemon_urls: [[pokemon.name, pokemon.url], ...prevState.pokemon_urls]
                }), () => {
                  fetch(pokemon.url)
                  .then((resp) => resp.json())
                  .then((json) => this.setState(state => ({
                    final_urls: [json.varieties[0].pokemon.url, ...state.final_urls]
                  }), () => {
                    fetch(json.varieties[0].pokemon.url)
                    .then((resp) => resp.json())
                    .then((json) => this.setState(state => ({
                      pokemon_sprites: [[json.name, json.sprites.front_default, pokemon.url.substring(pokemon.url.indexOf("pokemon-species/")+16, pokemon.url.length-1)], ...state.pokemon_sprites],
                    }), () => {
                      this.handlePokemonList()
                    }))
                    .catch((error) => this.setState(state => ({
                      data: error,
                    })))
                  }))
                  .catch((error) => this.setState(state => ({
                    data: error,
                  })))
                })
              ))
            })
        })
        .catch((error) => this.setState(state => ({
          data: error,
        })))
      })
    }
    
    render() {
        return (
          <View style={styles.container}>
            <View style={{display: this.state.specificPokemonScreen}}>
              <Image source={{uri: 'https://codehs.com/uploads/875cb00af68437787e0e527dc285cfc7'}} style={styles.gameboyImage} />
              <View style={styles.gameScreen}>
                    <ScrollView style={styles.scrollViewSizing}>
                      <Text>
                        {this.state.pokemon_sprites.length > 1024 ? 
                          <View> 
                          <TouchableHighlight
                            onPress={ ()=>{ Linking.openURL('https://www.pokemon.com/us/pokedex/'+this.state.selectedPokemon)}}>
                            <Image
                              source={{uri: this.state.pokemon_sprites[this.state.selectedPokemon-1][1]}}
                              style={{height: 200, width: 200}}
                            />
                          </TouchableHighlight>
                            <Text style={{fontFamily:'Calibri', textAlign: 'center', fontSize: 18}}>
                            {this.state.pokemon_sprites[this.state.selectedPokemon-1][0].substring(0, 1).toUpperCase()+ this.state.pokemon_sprites[this.state.selectedPokemon-1][0].substring(1)}
                            </Text>
                            <Text style={{fontFamily:'Calibri', textAlign: 'center', fontSize: 16}}>
                              Abilities:
                            </Text>
                            {this.state.abilities.map((element) => (
                              <Text style={{fontFamily:'Calibri', textAlign: 'center', fontSize: 12}}>
                                {element.ability.name.substring(0, 1).toUpperCase() + element.ability.name.substring(1)}
                              </Text>
                            ))}
                          </View> : 
                          <View>
                            <Text>
                              Loading...
                            </Text>
                            
                          </View>
                        }
                        
                      </Text>
                    </ScrollView>
                    <TouchableHighlight style={styles.navButton}
                        onPress={this.handlePokemonList}
                    >
                        <Text>
                            Back
                        </Text>
                    </TouchableHighlight>
              </View>
            </View>
            <View style={{display: this.state.loadingScreen}}>
              <Image source={{uri: 'https://codehs.com/uploads/875cb00af68437787e0e527dc285cfc7'}} style={styles.gameboyImage} />
              <View style={styles.gameScreen}>
              <Text style={styles.titleFont}>
                Pokedex
              </Text>
              <TouchableHighlight style={styles.navButton}
                onPress={this.update}
                >
                <Text>
                    Load
                </Text>
              </TouchableHighlight>
              </View>
            </View>
            <View style={{display: this.state.pokemonListScreen}}>
              <Image source={{uri: 'https://codehs.com/uploads/875cb00af68437787e0e527dc285cfc7'}} style={styles.gameboyImage} />
              <View style={styles.gameScreen}>
                <ScrollView style={styles.scrollViewSizing}>
                  {this.state.pokemon_sprites.length > 1024 ? this.state.pokemon_sprites.map((pokemon) => (
                    <TouchableHighlight
                      onPress={() => {this.loadSpecificScreen(pokemon[2])}}
                      >
                      <View style={{alignItems: 'center', marginTop: 12, marginBottom: 12, borderWidth: 2, borderRadius: 15, backgroundColor: 'rgba(52, 52, 52, 0.5)'}}>
                        <Image
                          source={{uri: pokemon[1]}}
                          style={{height: 200, width: 200}}
                          />
                        <Text style={styles.pokemonText}>
                        {pokemon[0].substring(0, 1).toUpperCase() + pokemon[0].substring(1)}
                        </Text>
                      </View>
                    </TouchableHighlight>
                  )) : <Text> Loading... </Text>}
                </ScrollView>
              </View>
            </View>
          </View>
        );
    }
}
const styles = StyleSheet.create({
    container: {
        height: deviceHeight,
        width: deviceWidth,
        alignItems: 'center',
    },
    navButton: {
      height: deviceHeight/14,
      width: deviceWidth/3,
      marginTop: 10,
      backgroundColor: 'rgba(52, 52, 52, 0.5)',
      borderWidth: 2,
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily:'Calibri',
    },
    gameboyImage: {
      width: deviceWidth,
      height: deviceHeight,
    },
    scrollViewSizing: {
      height: deviceHeight*10/32,
      width: deviceHeight*83/256,
      alignItems:'center',
    },
    pokemonText: {
      fontFamily:'Calibri', 
      fontSize: 16,
    },
    gameScreen: {
      position: 'absolute',
      alignItems: 'center',
      justifyContent: 'center',
      top: deviceHeight*15/128,
      left: deviceHeight*20/256,
      height: deviceHeight*10/32,
      width: deviceHeight*83/256,
      backgroundColor: '00FFFFFF',
      fontFamily:'Calibri',
    },
    titleFont: {
      fontSize: 25,
      fontFamily:'Calibri',
    }
});
