import { Component, CUSTOM_ELEMENTS_SCHEMA, signal } from '@angular/core';
import '@arcgis/map-components/components/arcgis-map'
import { ArcgisMap } from '@arcgis/map-components/components/arcgis-map';
import TileLayer from '@arcgis/core/layers/TileLayer';
import MapImageLayer from '@arcgis/core/layers/MapImageLayer';
import '@arcgis/map-components/components/arcgis-layer-list';
@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class App {
  mapComponent!: ArcgisMap
  oceanBaseMapUrl: string = 'https://services.arcgisonline.com/arcgis/rest/services/Ocean/World_Ocean_Base/MapServer'
  censusMapServerUrl: string = 'https://sampleserver6.arcgisonline.com/arcgis/rest/services/Census/MapServer'

  arcgisViewReadyChange(event: any){
    this.mapComponent = event.target as ArcgisMap

    const oceanBaseMap = new TileLayer({
      url: this.oceanBaseMapUrl
    })

    const census = new MapImageLayer({
      url: this.censusMapServerUrl
    })

    this.mapComponent.map?.addMany([oceanBaseMap, census])
  }
}
